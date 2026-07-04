<template>
    <PageIntro
        description="A selection of websites, client work, practical tools, and package collections,
            ranging from commissioned projects to open-source code built for others to inspect, use, or adapt."
        title="Projects, libraries, and portfolio pieces"/>

    <Projects :items="projectItems.portfolio" title="Websites and client work"/>

    <Projects :items="projectItems.openSource" title="Open-source projects"/>

    <Projects :items="projectItems.libraries" title="Libraries and packages"/>
</template>

<script lang="ts" setup>
import { PageIntro } from '@/components/ui';
import { Projects } from '@/components/content';
import { projects as projectItems } from '@/data';
</script>
