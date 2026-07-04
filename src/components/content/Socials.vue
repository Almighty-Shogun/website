<template>
    <div :class="$style.socials">
        <component
            v-for="item in socials"
            :is="item.href ? 'a' : 'button'"
            :key="item.value"
            :class="clsx($style.socialItem, item.onClick && isCopied && $style.socialCopied)"
            :href="item.href || undefined"
            :rel="isExternalLink(item.href) ? 'noreferrer' : undefined"
            :type="item.href ? undefined : 'button'"
            :target="isExternalLink(item.href) ? '_blank' : undefined"
            @click="item.onClick">

            <Icon :name="item.icon" :class="$style.socialIcon"/>
            <span :class="$style.socialContent">
                <small>{{ item.onClick && isCopied ? 'Copied!' : item.value }}</small>
            </span>
        </component>
    </div>
</template>

<script setup lang="ts">
import { clsx } from 'clsx';
import { Icon } from '@/components/ui';
import { useClipboard } from '@/composables';
import { type Social, socials as baseSocials } from '@/data';
import $style from '@/assets/scss/components/Socials.module.scss'

const socials: Social[] = [
    ...baseSocials,
    {
        value: 'almightyshogun',
        icon: 'discord',
        onClick: async () => await copy('almightyshogun')
    }
];

const { copy, isCopied } = useClipboard();

const isExternalLink = (href?: string) => href?.startsWith('http') ?? false;
</script>
