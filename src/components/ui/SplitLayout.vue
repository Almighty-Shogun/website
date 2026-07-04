<template>
    <div :class="$style.splitLayout">
        <slot/>
    </div>
</template>

<script setup lang="ts">
import $style from '@/assets/scss/components/SplitLayout.module.scss'
</script>
