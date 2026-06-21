<template>
    <Dialog v-model:visible="model" modal header="Ergebnis eintragen" :style="{ width: '25rem' }">
        <Form v-slot="$form" :resolver="resolver" :initial-values="initialValues" @submit="onFormSubmit">
            <div class="flex items-center gap-4 mb-4">
                <TeamItem :name="props.teamA.isoLong" :code="props.teamA.iso" :size="size" rounded />
                <div :class="resultClasses" :style="size === 'normal' ? 'margin-bottom: 2px;' : ''">
                    <InputNumber name="scoreA" :inputStyle="{ width: '3rem' }" size="large" :min="0" :max="99" />
                    <span class="mx-4">:</span>
                    <InputNumber name="scoreB" :inputStyle="{ width: '3rem' }" size="large" :min="0" :max="99" />
                </div>
                <TeamItem :name="props.teamB.isoLong" :code="props.teamB.iso" :size="size" rounded backwards />
            </div>
            <Message v-if="$form.scoreA?.invalid || $form.scoreB?.invalid" severity="error" size="small"
                variant="simple">
                Bitte beide Ergebnisse eintragen.
            </Message>
            <Button class="w-full" type="submit" severity="secondary" label="Submit" />
        </Form>
    </Dialog>
</template>

<script setup lang="ts">
import Dialog from 'primevue/dialog';
import InputNumber from 'primevue/inputnumber';
import { Form } from '@primevue/forms';
import Button from 'primevue/button'
import Message from 'primevue/message'
import type { Team } from '@/types/Team';
import { computed } from 'vue';
import TeamItem from './TeamItem.vue';
import { put } from '@/api/config.ts';

const model = defineModel({
    type: Boolean,
    default: false
})

const props = withDefaults(defineProps<{
    id: number,
    teamA: Team;
    scoreA?: string;
    teamB: Team;
    scoreB?: string;
    size?: 'normal' | 'big';
}>(), {
    size: 'normal',
});

const emit = defineEmits(["matchUpdated"]);

const initialValues = computed(() => ({
    scoreA: props.scoreA !== undefined && props.scoreA !== ''
        ? Number(props.scoreA)
        : null,
    scoreB: props.scoreB !== undefined && props.scoreB !== ''
        ? Number(props.scoreB)
        : null
}))

const resolver = (event: any) => {
    const values = event.values ?? {}

    const errors: Record<string, { message: string }[]> = {}

    if ((values.scoreA === null || values.scoreA === undefined) && values.scoreB) {
        errors.scoreA = [{ message: 'Score A fehlt.' }]
    }

    if ((values.scoreB === null || values.scoreB === undefined) && values.scoreA) {
        errors.scoreB = [{ message: 'Score B fehlt.' }]
    }

    return {
        values,
        errors
    }
}

const resultClasses = computed(() => {
    let classes = 'text-2xl font-white font-bold flex items-center mx-4';
    if (props.size === 'big') {
        classes += ' text-4xl mb-1';
    }
    return classes;
})

const onFormSubmit = ({ valid, values }: any) => {
    if (!valid) {
        return
    }
    put(`/matches/${props.id}`, {
        "scoreHome": values.scoreA,
        "scoreAway": values.scoreB
    }).then(() => {
        emit("matchUpdated")
    }).catch(error => {
        console.error('Error fetching matches:', error);
    });
    console.log('Score A:', values.scoreA)
    console.log('Score B:', values.scoreB)

    model.value = false
}

</script>