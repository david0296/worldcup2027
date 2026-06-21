<template>
    <div class="bg-gray-100 p-5 m-5">
        <span class="text-4xl font-bold">Gruppe {{ group?.name }}</span>
        <div class="mt-5" v-for="match in group?.matches" :key="match.id">
            <span class="text-xl font-semibold">{{ formatDisplayDate(match.date) }}</span>
            - {{ match.location?.city ?? '' }} ({{ match.location?.name ?? ''
            }})
            <Match :id="match.id" :teamA="match.homeTeam" :teamB="match.awayTeam" :scoreA="match.scoreHome?.toString()"
                :scoreB="match.scoreAway?.toString()" size="normal" @matchUpdated="handleMatchUpdated" /> 
        </div>
        <GroupTable ref="groupTable" :groupId="groupId" />
    </div>
</template>

<script setup lang="ts">
import api from '@/api/config';
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Match from '@/components/MatchItem.vue';
import type { Group } from '@/types/Group';
import GroupTable from '@/components/GroupTable.vue';
import { useTemplateRef } from 'vue';

const route = useRoute();
const group = ref<Group | null>(null);

const groupId = computed<number>(() => {
    const id = route.params.id;
    const value = Array.isArray(id) ? id[0] : id;
    return value ? parseInt(value, 10) : 0;
});

function fetchGroup() {
    const id = groupId.value;
    if (!id) {
        return;
    }
    api.get<Group>(`/groups/${id}`).then((response) => {
        group.value = response.data;
    }).catch(error => {
        console.error('Error fetching group:', error);
    });
}

const groupTable = useTemplateRef<{
    fetchStandings: () => void;
}>('groupTable');

function handleMatchUpdated() {
    fetchGroup();
    groupTable.value?.fetchStandings();
}

watch(
    () => route.params.id,
    (id, prevId) => {
        if (id !== prevId) {
            console.log(`Group ID changed from ${prevId} to ${id}, fetching new group data...`);
            fetchGroup();
        }
    }
);

function formatDisplayDate(isoDate: string) {
    return new Date(isoDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

onMounted(() => {
    console.log(`Component mounted with group ID: ${groupId.value}`);
    fetchGroup();
});

</script>