<script setup lang="ts">
import MatchItem from '@/components/MatchItem.vue';

</script>

<template>
    <div class="p-4">
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="4"
            :teamB="{ id: 2, name: 'Portugal', iso: 'PT' }" :scoreB="0" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="2"
            :teamB="{ id: 2, name: 'Ghana', iso: 'GH' }" :scoreB="2" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="1"
            :teamB="{ id: 2, name: 'USA', iso: 'US' }" :scoreB="0" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="2"
            :teamB="{ id: 2, name: 'Algerien', iso: 'DZ' }" :scoreB="1" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="1"
            :teamB="{ id: 2, name: 'Frankreich', iso: 'FR' }" :scoreB="0" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="7"
            :teamB="{ id: 2, name: 'Brasilien', iso: 'BR' }" :scoreB="1" size="big" />
        <MatchItem class="m-4" :teamA="{ id: 1, name: 'Deutschland', iso: 'DE' }" :scoreA="1"
            :teamB="{ id: 2, name: 'Argentinien', iso: 'AR' }" :scoreB="0" size="big" />
    </div>
</template>