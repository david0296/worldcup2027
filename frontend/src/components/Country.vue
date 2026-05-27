<template>
    <div class="flex items-center gap-3">
        <CountryFlag class="!m-0 block" :country='code' size='big' />
        <span class="text-3xl leading-none mb-1">{{ name }}</span>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    name: string;
    code: string;
}>();

</script>