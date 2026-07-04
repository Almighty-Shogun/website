<template>
    <div :class="$style.appShell">
        <Navigation/>

        <main :class="$style.appFrame">
            <RouterView v-slot="{ Component, route }">
                <RouteTransition>
                    <div :key="route.fullPath">
                        <component :is="Component"/>
                    </div>
                </RouteTransition>
            </RouterView>
        </main>

        <Footer/>
    </div>
</template>

<script lang="ts" setup>
import { Footer, Navigation } from '@/components/ui';
import { RouteTransition } from '@/components/transition';
import $style from '@/assets/scss/components/App.module.scss';
</script>
