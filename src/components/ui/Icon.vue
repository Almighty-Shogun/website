<template>
    <svg
        :class="$style.icon"
        :style="{
            fontSize: size && `${size}px`,
            scale: definition && definition.scale > 1 ? definition.scale : undefined
        }"
        :viewBox="`0 0 ${definition?.width} ${definition?.height}`"
        focusable="false">
        <path
            v-for="path in definition?.paths"
            :d="path"
            fill="currentColor"/>
    </svg>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { iconRegistry } from '@/utils';
import $style from '@/assets/scss/components/Icon.module.scss';

const { name, size } = defineProps<Readonly<{
    size?: number | string;
    name?: string;
}>>();

const definition = computed(() => {
    if (!name) {
        return null;
    }

    const icon = iconRegistry[name];

    if (!icon) {
        return null;
    }

    return {
        width: icon[0],
        height: icon[1],
        paths: (Array.isArray(icon[4]) ? icon[4] : [icon[4]]) as string[],
        scale: Math.max(1, icon[0] / 512)
    };
});
</script>
