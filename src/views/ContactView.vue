<template>
    <div>
        <PageIntro
            title="Let’s talk"
            description="Open to programming conversations, collaboration ideas, open-source work,
            and selected commissions for websites, tooling, automation, or developer utilities."/>

        <div :class="$style.contactDetails">
            <p>
                Email and Discord are best for detailed or faster replies, while GitHub and Twitter/X work well for shorter messages.
            </p>

            <Socials :class="$style.socialsGrid"/>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { PageIntro } from '@/components/ui';
import { Socials } from '@/components/content';
import $style from '@/assets/scss/views/ContactView.module.scss';
</script>
