<template>
    <header
        ref="rootElement"
        :class="clsx($style.navigation, isScrolled && $style.navigationScrolled, isOpen && $style.navigationOpen)">
        <div :class="$style.navigationContent">
            <RouterLink :class="$style.navigationBrand" aria-label="Almighty Shogun home" to="/">
                <img :class="$style.navigationLogo" alt="Shogun App Icon" src="https://cdn.shogun.ms/assets/branding/app-icon-512.svg"/>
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

            <button
                :aria-expanded="isOpen"
                :aria-label="isOpen ? 'Close menu' : 'Open menu'"
                :class="$style.navigationToggle"
                aria-controls="navigation-panel"
                type="button"
                @click="isOpen = !isOpen">
                <Icon :class="clsx($style.navigationToggleIcon, isOpen && $style.navigationToggleIconHidden)" name="bars"/>
                <Icon :class="clsx($style.navigationToggleIcon, !isOpen && $style.navigationToggleIconHidden)" name="xmark"/>
            </button>
        </div>

        <div id="navigation-panel" :class="$style.navigationPanel">
            <div :class="$style.navigationPanelClip">
                <nav :class="$style.navigationPanelList" aria-label="Primary navigation">
                    <RouterLink
                        v-for="item in navigation"
                        :key="item.to"
                        :active-class="$style.routerLinkActive"
                        :class="$style.navigationLink"
                        :exact-active-class="$style.routerLinkActive"
                        :to="item.to"
                        @click="isOpen = false">
                        <Icon :name="item.icon"/>
                        <span>{{ item.label }}</span>
                    </RouterLink>
                </nav>
            </div>
        </div>
    </header>
</template>

<script lang="ts" setup>
import clsx from 'clsx';
import Icon from './Icon.vue';
import { useRoute } from 'vue-router';
import type { NavigationItem } from '@/data';
import { useWindowScroll } from '@/composables';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import $style from '@/assets/scss/components/Navigation.module.scss';

const navigation: NavigationItem[] = [
    { label: 'Home', to: '/', icon: 'house' },
    { label: 'About', to: '/about', icon: 'user' },
    { label: 'Work', to: '/work', icon: 'briefcase' },
    { label: 'Contact', to: '/contact', icon: 'envelope' }
];

const route = useRoute();
const { isPastThreshold: isScrolled } = useWindowScroll(1);

const isOpen = ref<boolean>(false);
const rootElement = ref<HTMLElement | null>(null);

function closeOnOutsidePress(event: PointerEvent): void {
    if (!isOpen.value || rootElement.value?.contains(event.target as Node)) {
        return;
    }

    isOpen.value = false;
}

function closeOnEscape(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
        isOpen.value = false;
    }
}

// Navigating to the page you are already on does not change the route, so the
// links close the menu themselves as well.
watch(() => route.fullPath, () => isOpen.value = false);

onMounted(() => {
    document.addEventListener('pointerdown', closeOnOutsidePress);
    document.addEventListener('keydown', closeOnEscape);
});

onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', closeOnOutsidePress);
    document.removeEventListener('keydown', closeOnEscape);
});
</script>
