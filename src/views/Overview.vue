<template>
    <section class="bg-blue-700">
        <h1 class="text-3xl font-bold underline">
            Overview
        </h1>
        <p>Welcome to the World Cup 2026 overview page.</p>
        <Card class="bg-white my-5" v-for="group in data.world_cup_2026.groups" :key="group.group_name">
            <template #title>
                <span class="text-5xl font-bold">{{ group.group_name }}</span>
            </template>
            <template #content>
                <div class="flex text-4xl my-3" v-for="position in group.positions">
                    <Country :name="getCountry(position.teamId)?.name || ''"
                        :code="getCountry(position.teamId)?.iso || ''" />
                </div>
            </template>
        </Card>
    </section>
</template>

<script setup lang="ts">
import * as data from "@/assets/worldcup.json";
import Country from "@/components/Country.vue";
import { onMounted } from "vue";
import Card from 'primevue/card';

onMounted(() => {
    console.log(data.world_cup_2026.teams);
});

function getCountry(id: number) {
    return data.world_cup_2026.teams.find((team) => team.id === id);
}

</script>

<style scoped>
section {
    padding: 1.5rem;
}
</style>
