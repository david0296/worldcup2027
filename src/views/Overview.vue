<template>
    <section class="bg-blue-700">
        <div class="pb-5">
            <span class="text-6xl font-bold text-white">
                FIFA World Cup 2026 - Alle Gruppen
            </span>
        </div>
        <div class="grid grid-cols-3 gap-10 px-5">
            <Card class="bg-white" v-for="group in data.world_cup_2026.groups" :key="group.group_name">
                <template #title>
                    <span class="text-5xl font-bold">Gruppe {{ group.group_name }}</span>
                </template>
                <template #content>
                    <div class="flex ml-5 my-3" v-for="position in group.positions">
                        <Country :name="getCountry(position.teamId)?.name || ''"
                            :code="getCountry(position.teamId)?.iso || ''" />
                    </div>
                </template>
            </Card>
        </div>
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
