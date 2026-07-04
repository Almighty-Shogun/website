<template>
    <header :class="clsx($style.navigation, isScrolled && $style.navigationScrolled)">
        <div :class="$style.navigationContent">
            <RouterLink :class="$style.navigationBrand" aria-label="Almighty Shogun home" to="/">
                <img :class="$style.navigationLogo" src="https://cdn.shogun.ms/assets/branding/app-icon-512.svg" alt="Shogun App Icon"/>
                <span :class="$style.navigationBrandText">
                    <span>Almighty</span>
                    <span>Shogun</span>
                </span>
            </RouterLink>

            <nav :class="$style.navigationNav" aria-label="Primary navigation">
                <RouterLink
                    v-for="item in navigation"
                    :key="item.to"
                    :active-class="$style.routerLinkActive"
                    :class="$style.navigationLink"
                    :exact-active-class="$style.routerLinkActive"
                    :to="item.to">
                    <Icon :name="item.icon"/>
                    <span>{{ item.label }}</span>
                </RouterLink>
            </nav>
        </div>
    </header>
</template>

<script lang="ts" setup>
import clsx from 'clsx';
import Icon from './Icon.vue';
import type { NavigationItem } from '@/data';
import { useWindowScroll } from '@/composables';
import $style from '@/assets/scss/components/Navigation.module.scss';

const navigation: NavigationItem[] = [
    { label: 'Home', to: '/', icon: 'house' },
    { label: 'About', to: '/about', icon: 'user' },
    { label: 'Work', to: '/work', icon: 'briefcase' },
    { label: 'Contact', to: '/contact', icon: 'envelope' }
];

const { isPastThreshold: isScrolled } = useWindowScroll(1);
</script>
