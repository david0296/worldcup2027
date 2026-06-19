<template>
    <div class="flex flex-col border w-full bg-blue-800">
        <div class="flex items-center h-16 px-5">
            <span class="text-2xl font-bold text-white mr-10">
                FIFA World Cup 2026
            </span>

            <div class="flex items-center">
                <div v-for="(item, index) in menuItems" :key="item.label"
                    class="relative hover:bg-blue-600 h-16 cursor-pointer items-center flex"
                    @click="handleMenuClick(item, index)">
                    <span :class="menuItemClasses">
                        {{ item.label }}
                    </span>
                    <div v-if="item.submenu || item.label === 'Mannschaften'" v-show="activeIndex === index"
                        class="absolute left-0 top-full z-10 min-w-max">
                        <div class="bg-white text-black rounded shadow-lg">
                            <div v-if="item.label === 'Mannschaften'" class="grid grid-cols-4 gap-2 p-4">
                                <div v-for="team in teams" :key="team.label"
                                    class="flex hover:bg-gray-100 cursor-pointer whitespace-nowrap items-center gap-3"
                                    @click.stop="handleSubmenuClick(team.route)">
                                    <CountryFlag :country="team.iso" class="!mb-0" />
                                    <span class="text-lg">{{ team.isoLong.toUpperCase() }}</span>
                                </div>
                            </div>
                            <div v-else v-for="sub in item.submenu" :key="sub.label"
                                class="px-4 py-2 hover:bg-gray-100 cursor-pointer whitespace-nowrap"
                                @click.stop="handleSubmenuClick(sub.route)">
                                {{ sub.label }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import api from '@/api/config';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const teams = ref<TeamMenuItem[]>([]);

type TeamMenuItem = {
    label: string;
    route: string;
    iso: string;
    isoLong: string;
}

type MenuItem = {
    label: string;
    route: string;
    submenu?: {
        label: string;
        route: string;
    }[];
};

const menuItems = ref<MenuItem[]>([
    {
        label: 'Spielplan',
        route: '/matches'
    },
    {
        label: 'Gruppen',
        route: '/overview',
        submenu: [
            { label: 'Alle Gruppen', route: '/overview' },
            { label: 'Gruppe A', route: '/groups/1' },
            { label: 'Gruppe B', route: '/groups/2' },
            { label: 'Gruppe C', route: '/groups/3' },
            { label: 'Gruppe D', route: '/groups/4' },
            { label: 'Gruppe E', route: '/groups/5' },
            { label: 'Gruppe F', route: '/groups/6' },
            { label: 'Gruppe G', route: '/groups/7' },
            { label: 'Gruppe H', route: '/groups/8' }
        ]
    },
    {
        label: 'Mannschaften',
        route: '/teams',
    }
]);

const menuItemClasses =
    'inline-block text-xl text-white mx-5 transition-colors';

const activeIndex = ref<number | null>(null);

function handleMenuClick(item: MenuItem, index: number) {
    if (item.submenu || item.label === 'Mannschaften') {
        activeIndex.value = activeIndex.value === index ? null : index;
    } else {
        activeIndex.value = null;
        router.replace(item.route);
    }
}

function handleSubmenuClick(route: string) {
    activeIndex.value = null;
    router.replace(route);
}

onMounted(() => {
    api.get('/teams').then(response => {
        teams.value = response.data.sort((a: TeamMenuItem, b: TeamMenuItem) => a.isoLong > b.isoLong ? 1 : a.isoLong < b.isoLong ? -1 : 0).map((t: any) => ({
            label: t.name,
            route: `/teams/${t.id}`,
            iso: t.iso,
            isoLong: t.isoLong
        }));
        console.log('Fetched teams:', teams.value);
    }).catch(error => {
        console.error('Error fetching teams:', error);
    });
})
</script>