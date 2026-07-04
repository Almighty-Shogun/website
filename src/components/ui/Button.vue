<template>
    <RouterLink
        v-if="to"
        v-slot="{ href: routeHref, navigate }"
        :to="to"
        custom>
        <a
            :class="buttonClass"
            :href="routeHref"
            v-bind="cleanAttrs"
            @click="navigate">
            <slot/>
        </a>
    </RouterLink>

    <a
        v-else-if="href"
        :class="buttonClass"
        :href="href"
        :rel="resolvedRel"
        :target="target"
        v-bind="cleanAttrs">
        <slot/>
    </a>

    <button
        v-else
        :class="buttonClass"
        :disabled="disabled"
        :type="type"
        v-bind="cleanAttrs">
        <slot/>
    </button>
</template>

<script lang="ts" setup>
import clsx from 'clsx';
import { computed, useAttrs } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import $style from '@/assets/scss/components/Button.module.scss';

defineOptions({
    inheritAttrs: false
});

const CLASS_MAP = {
    primary: $style.buttonPrimary,
    secondary: $style.buttonSecondary,
    link: $style.buttonLink
};

const {
    disabled = false,
    href,
    rel,
    target,
    to,
    type = 'button',
    variant = 'primary'
} = defineProps<Readonly<{
    disabled?: boolean;
    href?: string;
    rel?: string;
    target?: string;
    to?: RouteLocationRaw;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'link';
}>>();

const attrs = useAttrs();

const cleanAttrs = computed(() => {
    const { class: _class, ...rest } = attrs;
    return rest;
});

const buttonClass = computed(() => clsx(CLASS_MAP[variant], attrs.class));

const resolvedRel = computed(() => {
    if (rel) {
        return rel;
    }

    return target === '_blank' ? 'noopener noreferrer' : undefined;
});
</script>
