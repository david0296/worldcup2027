<template>
    <div class="flex items-center gap-3">
        <CountryFlag v-if="rounded" class="!m-0 block !w-10 rounded-4xl" style="background-position-x: -6px"
            :country='code' size='big' />
        <CountryFlag v-else class="!m-0 block" :country='code' size='big' />
        <span class="text-3xl leading-none mb-1">{{ name }}</span>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    name: string;
    code: string;
    rounded?: boolean;
}>();

</script>