<template>
    <div :class="$style.socials">
        <component
            :is="item.href ? 'a' : 'button'"
            v-for="item in socials"
            :key="item.value"
            :class="clsx($style.socialItem, item.onClick && isCopied && $style.socialCopied)"
            :href="item.href || undefined"
            :rel="isExternalLink(item.href) ? 'noreferrer' : undefined"
            :target="isExternalLink(item.href) ? '_blank' : undefined"
            :type="item.href ? undefined : 'button'"
            @click="item.onClick">

            <Icon :class="$style.socialIcon" :name="item.icon"/>
            <span :class="$style.socialContent">
                <small>{{ item.onClick && isCopied ? 'Copied!' : item.value }}</small>
            </span>
        </component>
    </div>
</template>

<script lang="ts" setup>
import { clsx } from 'clsx';
import { Icon } from '@/components/ui';
import { useClipboard } from '@/composables';
import { type Social, socials as baseSocials } from '@/data';
import $style from '@/assets/scss/components/Socials.module.scss';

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
