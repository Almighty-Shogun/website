<template>
    <div :class="$style.pageSection">
        <div v-if="title || $slots.actions" :class="clsx($style.pageSectionHeading, $slots.actions && $style.pageSectionRow)">
            <h2 v-if="title">{{ title }}</h2>

            <slot name="actions"/>
        </div>

        <slot/>
    </div>
</template>

<script lang="ts" setup>
import clsx from 'clsx';
import $style from '@/assets/scss/components/PageSection.module.scss';

defineProps<Readonly<{
    title?: string;
}>>();
</script>
