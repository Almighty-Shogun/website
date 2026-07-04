<template>
    <div :class="$style.homeHero">
        <div :class="$style.homeIdentity" aria-label="Developer profile summary">
            <div :class="$style.homePortrait">
                <img :src="profile.avatar" alt="Almighty Shogun GitHub profile picture"/>
            </div>
        </div>

        <div :class="$style.homeContent">
            <h1>
                <span>Hi</span>, I’m {{ profile.shortName }}
            </h1>

            <p v-html="profile.summary"/>

            <div :class="$style.homeActions">
                <Button to="/work">
                    <Icon name="folder-open"/>
                    View work
                </Button>

                <Button to="/contact" variant="secondary">
                    <Icon name="envelope"/>
                    Contact
                </Button>
            </div>
        </div>
    </div>

    <Projects :items="projectItems.featured" title="Featured & Latest works">
        <Button to="/work" variant="link">
            View all
            <Icon name="arrow-right"/>
        </Button>
    </Projects>
</template>

<script lang="ts" setup>
import { Button, Icon } from '@/components/ui';
import { Projects } from '@/components/content';
import { projects as projectItems, profile } from '@/data/portfolio';
import $style from '@/assets/scss/views/HomeView.module.scss';
</script>
