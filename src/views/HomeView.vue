<template>
    <div :class="$style.homeHero">
        <div :class="$style.homeIdentity">
            <div :class="$style.homePortrait">
                <img :src="profile.avatar" alt="Almighty Shogun GitHub profile picture"/>
            </div>
        </div>

        <div :class="$style.homeContent">
            <h1>
                Hi, I’m <span>{{ profile.shortName }}</span>
            </h1>

            <p>{{ profile.summary }}</p>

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
