<template>
    <div class="flex">
        <TeamItem :name="props.teamA.name" :code="props.teamA.iso" :size="size" rounded />
        <div :class="resultClasses" :style="size === 'normal' ? 'margin-bottom: 2px;' : ''" @click="showDialog = true">
            <span>{{ props.scoreA === undefined ? '-' : props.scoreA }}</span>
            <span class="mx-4">:</span>
            <span>{{ props.scoreB === undefined ? '-' : props.scoreB }}</span>
            <ResultDialog v-model="showDialog" v-bind="props" @matchUpdated="$emit('matchUpdated')" />
        </div>
        <TeamItem :name="props.teamB.name" :code="props.teamB.iso" :size="size" rounded backwards />
    </div>
</template>

<script setup lang="ts">
import type { Team } from '@/types/Team';
import TeamItem from '@/components/TeamItem.vue';
import { computed, ref } from 'vue';
import ResultDialog from './ResultDialog.vue';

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

const showDialog = ref(false)

const resultClasses = computed(() => {
    let classes = 'text-2xl font-white font-bold flex items-center mx-4 cursor-pointer';
    if (props.size === 'big') {
        classes += ' text-4xl mb-1';
    }
    return classes;
})
</script>