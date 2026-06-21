<template>
    <div class="bg-gray-100 p-5 m-5">
        <div v-if="team">
            <TeamItem :name="team.name || ''" :code="team.iso || ''" size="big" />
            <div class="mt-5">
                <span class="text-4xl font-semibold">Spiele</span>
                <div class="mt-3" v-for="match in matches" :key="match.id">
                    <span class="text-xl font-semibold">{{ formatDisplayDate(match.date) }}</span>
                    - Gruppe {{ match.group?.name }} - {{ match.location?.city ?? '' }} ({{ match.location?.name ?? ''
                    }})
                    <Match :id="match.id" :teamA="match.homeTeam" :teamB="match.awayTeam"
                        :scoreA="match.scoreHome?.toString()" :scoreB="match.scoreAway?.toString()" size="normal"
                        @matchUpdated = "fetchTeam" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import api from '@/api/config';
import type { Team } from '@/types/Team';
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import TeamItem from '@/components/TeamItem.vue';
import Match from '@/components/MatchItem.vue';

const route = useRoute();
const team = ref<Team | null>(null);

function fetchTeam() {
    const teamId = route.params.id;
    api.get<Team>(`/teams/${teamId}`).then((response) => {
        team.value = response.data;
    }).catch(error => {
        console.error('Error fetching team:', error);
    });
}

watch(
    () => route.params.id,
    (id, prevId) => {
        if (id !== prevId) {
            fetchTeam();
        }
    }
);

function formatDisplayDate(isoDate: string) {
    return new Date(isoDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

const matches = computed(() => {
    if (!team.value) return [];
    return [...(team.value.matchesAsHomeTeam || []), ...(team.value.matchesAsAwayTeam || [])]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
});

onMounted(() => {
    fetchTeam();
});

</script>