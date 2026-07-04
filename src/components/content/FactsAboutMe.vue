<template>
    <div :class="$style.profileFacts">
        <div v-for="fact in factsAboutMe" :key="fact.label" :class="$style.profileFact">
            <Icon :class="$style.profileFactIcon" :name="fact.icon"/>

            <span>{{ fact.label }}</span>
            <strong>{{ fact.value }}</strong>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { factsAboutMe } from '@/data';
import { Icon } from '@/components/ui';
import $style from '@/assets/scss/components/Facts.module.scss';
</script>
