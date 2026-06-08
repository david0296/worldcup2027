<template>
    <div class="flex">
        <TeamItem :name="props.teamA.name" :code="props.teamA.iso" :size="size" rounded />
        <div :class="resultClasses" :style="size === 'normal' ? 'margin-bottom: 2px;' : ''">
            <span>{{ props.scoreA || '1' }}</span>
            <span class="mx-4">:</span>
            <span>{{ props.scoreB || '0' }}</span>
        </div>
        <TeamItem :name="props.teamB.name" :code="props.teamB.iso" :size="size" rounded backwards />
    </div>
</template>

<script setup lang="ts">
import type { Team } from '@/types/Team';
import TeamItem from '@/components/TeamItem.vue';
import { computed } from 'vue';

const props = withDefaults(defineProps<{
    teamA: Team;
    scoreA?: number;
    teamB: Team;
    scoreB?: number;
    size?: 'normal' | 'big';
}>(), {
    size: 'normal',
});

const resultClasses = computed(() => {
    let classes = 'text-2xl font-white font-bold flex items-center mx-4';
    if (props.size === 'big') {
        classes += ' text-4xl mb-1';
    }
    return classes;
})
</script>