<template>
    <div class="flex">
        <span>{{ name }}</span>
        <CountryFlag :country='code' size='normal' />
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    name: string;
    code: string;
}>();

</script>