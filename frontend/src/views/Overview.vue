<template>
    <section class="bg-blue-700">
        <div class="pb-5">
            <span class="text-6xl font-bold text-white">
                FIFA World Cup 2026 - Alle Gruppen
            </span>
        </div>
        <div class="grid grid-cols-3 gap-10 px-5">
            <Card class="bg-white" v-for="group in groups" :key="group.name">
                <template #title>
                    <span class="text-5xl font-bold">Gruppe {{ group.name }}</span>
                </template>
                <template #content>
                    <div class="flex ml-5 my-3" v-for="team in group.teams" :key="team.id">
                        <Country :name="team.name || ''"
                            :code="team.iso || ''" />
                    </div>
                </template>
            </Card>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import Card from 'primevue/card';
import type { Group } from "@/types/Group";
import api from "@/api/config";
import Country from "@/components/Country.vue";

const groups = ref<Group[]>([]);

onMounted(() => {
    api.get('/groups').then(response => {
        groups.value = response.data;
    }).catch(error => {
        console.error('Error fetching groups:', error);
    });
});

</script>

<style scoped>
section {
    padding: 1.5rem;
}
</style>
