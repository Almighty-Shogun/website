<template>
    <div :class="$style.favoriteGames">
        <div v-for="game in favoriteGames" :key="game.name" :class="$style.favoriteGameItem">
            <a :class="$style.favoriteGameLink" :href="game.href" rel="noreferrer" target="_blank">
                <img :alt="`Icon of ${game.name}`" :class="clsx($style.favoriteGameImage, !game.skipRadius && $style.radius)" :src="game.icon"/>
                <span>{{ game.name }}</span>
            </a>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { clsx } from 'clsx';
import { favoriteGames } from '@/data';
import $style from '@/assets/scss/components/FavoriteGames.module.scss';
</script>
