<template>
    <table class="table-auto">
        <thead class="text-center text-2xl font-bold mx-4">
            <tr>
                <th>Platz</th>
                <th>Team</th>
                <th>Spiele</th>
                <th>S</th>
                <th>U</th>
                <th>N</th>
                <th>Tore</th>
                <th>Differenz</th>
                <th>Punkte</th>
            </tr>
        </thead>
        <tbody class="text-center text-2xl">
            <tr v-for="(standing, index) in standings" :key="standing.id">
                <td>{{ index + 1 }}</td>
                <td><TeamItem :name="standing.team.name" :code="standing.team.iso"></TeamItem></td>
                <td>{{ standing.played }}</td>
                <td>{{ standing.won }}</td>
                <td>{{ standing.drawn }}</td>
                <td>{{ standing.lost }}</td>
                <td>{{ standing.goalsFor }}:{{ standing.goalsAgainst }}</td>
                <td>{{ standing.goalsFor - standing.goalsAgainst }}</td>
                <td>{{ standing.points }}</td>
            </tr>
        </tbody>
    </table>
</template>

<script setup lang="ts">
import api from '@/api/config';
import type { GroupStanding } from '@/types/GroupStanding';
import { onMounted, onUpdated, ref, watch } from 'vue';
import TeamItem from './TeamItem.vue';

const props = defineProps<{
    groupId: number;
}>();

const standings = ref<GroupStanding[]>([]);

function fetchStandings() {
    api.get(`/groupStandings/byGroup/${props.groupId}`).then(response => {
        standings.value = response.data;
    }).catch(error => {
        console.error('Fehler beim Laden der Gruppentabelle:', error);
    });
}

onMounted(() => {
    fetchStandings();
});

watch(
    () => props.groupId,
    (newGroupId, oldGroupId) => {
        if (newGroupId !== oldGroupId) {
            fetchStandings();
        }
    }
);

defineExpose({
    fetchStandings
});

</script>

<style scoped>
th {
    padding: 0.5rem;
}
</style>