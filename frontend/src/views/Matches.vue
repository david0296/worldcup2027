<template>
    <section class="bg-blue-700">
        <div class="pb-5">
            <span class="text-6xl font-bold text-white">
                FIFA World Cup 2026 - Alle Matches
            </span>
        </div>
        <div class="grid px-5">
            <div v-for="group in groupedMatches" :key="group.date" class="mb-6">
                <Card class="bg-white">
                    <template #title>
                        <span class="text-3xl font-semibold">{{ formatDisplayDate(group.date) }}</span>
                    </template>
                    <template #content>
                        <div class="space-y-4">
                            <div v-for="match in group.matches" :key="match.id" class="p-2 border rounded">
                                <div class="text-2xl font-bold mb-2">Gruppe {{ match.group?.name }}</div>
                                <div class="flex justify-between items-center">
                                    <div class="font-medium">
                                        <Country class="mb-2" :name="match.homeTeam.name" :code="match.homeTeam.iso" rounded />
                                        <Country class="mb-2" :name="match.awayTeam.name" :code="match.awayTeam.iso" rounded />
                                    </div>
                                    <div class="text-xl text-gray-600">{{ formatTime(match.date) }}</div>
                                </div>
                                <div class="text-sm">{{ match.location?.city ?? '' }} ({{ match.location?.name ?? '' }})</div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import Card from 'primevue/card';
import { get } from "@/api/config";
import type { Match } from "@/types/Match";
import Country from "@/components/Country.vue";

const groupedMatches = ref<Array<{ date: string; matches: Match[] }>>([]);

function groupByDate(matches: Match[]) {
    const map = new Map<string, Match[]>();
    matches.forEach((m) => {
        const localDate = new Date(m.date);
        const key = `${localDate.getFullYear()}-${String(localDate.getMonth() + 1).padStart(2, '0')}-${String(localDate.getDate()).padStart(2, '0')}`;
        const arr = map.get(key) ?? [];
        arr.push(m);
        map.set(key, arr);
    });
    const groups = Array.from(map.entries()).map(([date, matches]) => ({ date, matches: matches.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) }));
    groups.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return groups;
}

function formatDisplayDate(isoDate: string) {
    return new Date(isoDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

onMounted(() => {
    get<Match[]>('/matches').then((data) => {
        groupedMatches.value = groupByDate(data);
    }).catch(error => {
        console.error('Error fetching matches:', error);
    });
});

</script>

<style scoped>
section {
    padding: 1.5rem;
}
</style>
