<template>
    <Transition
        :enter-active-class="$style.routeEnterActive"
        :enter-from-class="$style.routeEnterFrom"
        :leave-active-class="$style.routeLeaveActive"
        :leave-to-class="$style.routeLeaveTo"
        mode="out-in">
        <slot/>
    </Transition>
</template>

<script lang="ts" setup>
import $style from '@/assets/scss/components/Transition.module.scss';
</script>
