<template>
    <PageSection :title="title">
        <template v-if="$slots.default" #actions>
            <slot/>
        </template>

        <div v-if="items.length" :class="$style.projectsGrid">
            <div v-for="project in items" :key="project.name" :class="$style.projectCard">
                <img
                    width="700" height="400"
                    :alt="`${project.name} preview`" :class="$style.projectImage" :src="project.image"/>

                <div :class="$style.projectBody">
                    <h3>{{ project.name }}</h3>
                    <p>{{ project.description }}</p>
                </div>

                <div :class="$style.projectLinks" aria-label="Links">
                    <a
                        v-for="link in project.links"
                        :key="`${project.name}-${link.href}`"
                        :href="link.href"
                        rel="noreferrer"
                        target="_blank">
                        <Icon :name="link.icon"/>
                        {{ link.label }}
                    </a>
                </div>
            </div>
        </div>

        <div v-else :class="$style.projectEmptyState">
            <h3>No items to display yet</h3>
            <p>
                Items will appear here once they are ready to be shown. A few things are being prepared behind
                the scenes, so this space is worth checking again later.
            </p>
        </div>
    </PageSection>
</template>

<script lang="ts" setup>
import type { Project } from '@/data';
import { Icon, PageSection } from '@/components/ui';
import $style from '@/assets/scss/components/Projects.module.scss';

defineProps<Readonly<{
    title: string;
    items: Project[];
}>>();
</script>
