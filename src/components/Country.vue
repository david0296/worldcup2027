<template>
    <div class="flex">
        <CountryFlag :country='code' size='big' />
        <span>{{ name }}</span>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    name: string;
    code: string;
}>();

</script>