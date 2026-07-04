<template>
    <div :class="$style.splitLayout">
        <slot/>
    </div>
</template>

<script lang="ts" setup>
import $style from '@/assets/scss/components/SplitLayout.module.scss';
</script>
