<template>
    <PageIntro
        title="Projects, libraries, and portfolio pieces"
        description="A selection of websites, client work, practical tools, and package collections,
            ranging from commissioned projects to open-source code built for others to inspect, use, or adapt."/>

    <Projects title="Websites and client work" :items="projectItems.portfolio"/>

    <Projects title="Open-source projects" :items="projectItems.openSource"/>

    <Projects title="Libraries and packages" :items="projectItems.libraries"/>
</template>

<script setup lang="ts">
import { PageIntro } from '@/components/ui';
import { Projects } from '@/components/content';
import { projects as projectItems } from '@/data';
</script>
