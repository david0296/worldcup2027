<template>
    <div :class="'flex items-center' + (size === 'big' ? ' gap-4' : '')">
        <span v-if="backwards" :class="textClasses">{{ name }}</span>
        <CountryFlag v-if="rounded" class="!m-0 block !w-10 rounded-4xl" style="background-position-x: -6px"
            :country='code' :size='size' />
        <CountryFlag v-else class="!m-0 block" :country='code' :size='size' />
        <span v-if="!backwards" :class="textClasses">{{ name }}</span>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';


const props = withDefaults(defineProps<{
    name: string;
    code: string;
    rounded?: boolean;
    size?: 'normal' | 'big';
    backwards?: boolean;
}>(), {
    rounded: false,
    size: 'normal',
    backwards: false,
});

const textClasses = computed(() => {
    let classes = 'text-2xl leading-none mb-1';
    if (props.size === 'big') {
        classes += ' text-4xl';
    }
    return classes;
});

</script>