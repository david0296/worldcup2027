<template>
    <section>
        <h1>Overview</h1>
        <p>Welcome to the World Cup 2026 overview page.</p>
        <div v-for="group in data.world_cup_2026.groups" :key="group.group_name">
            <h2>{{ group.group_name }}</h2>
            <div class="flex" v-for="position in group.positions">
                <span>{{ position.position }}</span>
                <Country :name="getCountry(position.teamId)?.name || ''"
                    :code="getCountry(position.teamId)?.iso || ''" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import * as data from "@/assets/worldcup.json";
import Country from "@/components/Country.vue";
import { onMounted } from "vue";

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
