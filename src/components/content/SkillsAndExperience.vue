<template>
    <div :class="$style.skillsGrid">
        <div
            v-for="skill in skills"
            :key="skill.label"
            :class="$style.skillItem"
            :style="{ '--skill-color': skill.color }">
            <Icon :class="$style.skillIcon" :name="skill.icon"/>
            <span>{{ skill.label }}</span>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { skills } from '@/data';
import { Icon } from '@/components/ui';
import $style from '@/assets/scss/components/SkillsAndExperience.module.scss';
</script>
