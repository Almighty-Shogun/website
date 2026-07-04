<template>
    <div>
        <PageIntro
            :description="profile.summary"
            title="A self-taught developer with a practical builder mindset"/>

        <SplitLayout>
            <div :class="$style.aboutIntro">
                <h2>Who I am</h2>

                <p>
                    I live in the Netherlands and spend a lot of time programming, experimenting with different
                    languages, improving old code, and pushing projects toward a cleaner release.
                </p>

                <p>
                    My work leans toward tools that solve real problems: CLIs, reusable packages, server
                    automation, plugins, and web applications.
                </p>

                <div :class="$style.aboutDetails">
                    <div>
                        <h2>How it started</h2>

                        <p>{{ profile.origin }}</p>
                    </div>

                    <div>
                        <h2>What I like building</h2>

                        <p>
                            I enjoy practical software: web apps, CLIs, plugins, packages, automation, server
                            setups, and small systems that make repeated work easier.
                        </p>
                    </div>

                    <div>
                        <h2>Workflow</h2>

                        <p>
                            I do most of my development in JetBrains IDEs, including WebStorm, IntelliJ IDEA,
                            Rider, and CLion. Projects are kept in their own GitHub repositories, and the things I
                            host myself usually run on an Ubuntu server with services such as Cloudflare in front
                            of them for DNS, routing, and protection.
                        </p>
                    </div>

                    <div>
                        <h2>Favorite games</h2>

                        <FavoriteGames/>
                    </div>
                </div>
            </div>

            <aside :class="$style.aboutProfileAside">
                <img :class="$style.aboutAvatar" :src="profile.avatar" alt="Almighty Shogun GitHub profile picture"/>

                <FactsAboutMe/>
            </aside>
        </SplitLayout>

        <PageSection title="Skills and experience">
            <SkillsAndExperience/>
        </PageSection>

        <PageSection title="Find me online">
            <Socials/>
        </PageSection>
    </div>
</template>

<script lang="ts" setup>
import { profile } from '@/data/portfolio';
import { PageIntro, PageSection, SplitLayout } from '@/components/ui';
import { FactsAboutMe, FavoriteGames, SkillsAndExperience, Socials } from '@/components/content';
import $style from '@/assets/scss/views/AboutView.module.scss';
</script>
