<template>
    <div :class="$style.pageIntro">
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
    </div>
</template>

<script setup lang="ts">
import $style from '@/assets/scss/components/PageIntro.module.scss'

defineProps<Readonly<{
    title: string
    description: string
}>>()
</script>
