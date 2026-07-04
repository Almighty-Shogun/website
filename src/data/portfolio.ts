import { getPlaceholderImage } from '@/utils';
import type { Game, Fact, Projects, Skill, Social, Profile } from './types';

const today = new Date();
const birthdayHasPassed = today.getMonth() > 9 || (today.getMonth() === 9 && today.getDate() >= 24);
const age = today.getFullYear() - 1998 - (birthdayHasPassed ? 0 : 1);

export const factsAboutMe: Fact[] = [
    { label: 'Location', value: 'Netherlands', icon: 'location-dot' },
    { label: 'Timezone', value: 'Europe/Amsterdam', icon: 'clock' },
    { label: 'Birthday', value: `24 October 1998 (${age})`, icon: 'cake-candles' },
    { label: 'Favorite food', value: 'Pizza', icon: 'pizza-slice' },
    { label: 'Favorite drink', value: 'Monster Energy', icon: 'mug' }
];

export const favoriteGames: Game[] = [
    { name: 'Genshin Impact', href: 'https://genshin.hoyoverse.com/', icon: '/images/games/genshin-impact.png' },
    { name: 'Honkai: Star Rail', href: 'https://hsr.hoyoverse.com/', icon: '/images/games/honkai-star-rail.png' },
    { name: 'Wuthering Waves', href: 'https://wutheringwaves.kurogames.com/', icon: '/images/games/wuthering-waves.png' },
    { name: 'Neverness to Everness', href: 'https://nte.perfectworld.com/', icon: '/images/games/neverness-to-everness.png', skipRadius: true },
    { name: 'Hytale', href: 'https://hytale.com/', icon: '/images/games/hytale.png', skipRadius: true },
    { name: 'Minecraft', href: 'https://www.minecraft.net/', icon: '/images/games/minecraft.jpg' },
    { name: 'The Legend of Zelda series', href: 'https://zelda.nintendo.com/', icon: '/images/games/the-legend-of-zelda.png', skipRadius: true }
];

export const projects: Projects = {
    featured: [],
    portfolio: [],
    openSource: [
        {
            name: 'Budget Tracker',
            image: getPlaceholderImage('Budget Tracker'),
            description: 'A lightweight, menu-driven terminal application for managing personal finances, built while learning and exploring C.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/budget-tracker' }
            ]
        },
        {
            name: 'NGINX Ubuntu',
            image: getPlaceholderImage('NGINX Ubuntu'),
            description: 'A personal Ubuntu 24.04 setup for a production-ready NGINX server with PHP, database services, .NET SDK, and Cloudflare Tunnel support.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/nginx-ubuntu' }
            ]
        },
        {
            name: 'Codex GNOME Extension',
            image: getPlaceholderImage('Codex GNOME Extension'),
            description: 'A GNOME Shell extension that adds a Codex usage indicator to the top bar for quick visibility while working.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/codex-gnome-extension' }
            ]
        },
        {
            name: 'Shogun\'s DevPack',
            image: getPlaceholderImage('Shogun\'s DevPack'),
            description: 'A JetBrains plugin written in Kotlin with useful development helpers for personal workflows.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/shogun-devpack' }
            ]
        }
    ],
    libraries: [
        {
            name: 'Node Packages',
            image: getPlaceholderImage('Node Packages'),
            description: 'A collection of Node and Bun packages used across personal projects.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/node-packages' },
                { icon: 'book', label: 'Docs', href: 'https://node-packages.shogun.ms' }
            ]
        },
        {
            name: 'NuGet Packages',
            image: getPlaceholderImage('NuGet Packages'),
            description: 'Reusable NuGet packages for .NET-oriented projects and experiments.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/nuget-packages' },
                { icon: 'book', label: 'Docs', href: 'https://nuget-packages.shogun.ms' }
            ]
        },
        {
            name: 'Genshin Datamine',
            image: getPlaceholderImage('Genshin Datamine'),
            description: 'Node and Bun packages around Genshin Impact datamining workflows.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/genshin-datamine' }
            ]
        },
        {
            name: 'Discord Webhook',
            image: getPlaceholderImage('Discord Webhook'),
            description: 'A PHP 8.3+ implementation for Discord webhooks.',
            links: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Almighty-Shogun/discord-webhook' }
            ]
        }
    ],
};

export const profile: Profile = {
    shortName: 'Shogun',
    avatar: 'https://avatars.githubusercontent.com/u/96011415?v=4',
    summary: `A ${age}-year-old, 100% self-taught developer, gamer, and father who likes building practical tools, experimenting with languages, and turning personal projects into open-source software.`,
    origin: 'I started programming around the age of 12 or 13, during the early days of Habbo Retros. I wanted to create my own retro, so I started changing files to see what would happen. When I realized I could change the website layout and behavior, I began experimenting more seriously. That curiosity eventually grew into becoming a self-taught developer proficient in several languages.',
};

export const skills: Skill[] = [
    { label: 'HTML', icon: 'html5', color: '#e34f26' },
    { label: 'CSS', icon: 'css3', color: '#1572b6' },
    { label: 'SCSS', icon: 'sass', color: '#cc6699' },
    { label: 'TailwindCSS', icon: 'tailwind-css', color: '#06b6d4' },
    { label: 'Vue', icon: 'vuejs', color: '#42b883' },
    { label: 'JavaScript', icon: 'js', color: '#f7dd1d' },
    { label: 'TypeScript', icon: 'typescript', color: '#3178c6' },
    { label: 'Laravel', icon: 'laravel', color: '#ff2d20' },
    { label: 'Node.js', icon: 'node-js', color: '#5fa04e' },
    { label: 'PHP', icon: 'php', color: '#777bb4' },
    { label: 'Java', icon: 'java', color: '#e51f24' },
    { label: 'C', icon: 'c', color: '#659ad2' },
    { label: 'C++', icon: 'cpp', color: '#00599c' },
    { label: 'C# / .NET', icon: 'microsoft', color: '#0078d4' },
    { label: 'Kotlin', icon: 'kotlin', color: '#7f52ff' },
    { label: 'SQL', icon: 'database', color: '#336791' },
    { label: 'Git', icon: 'git-alt', color: '#f05032' }
];

export const socials: Social[] = [
    {
        value: 'alm1ghtyshogun1998@gmail.com',
        href: 'mailto:alm1ghtyshogun1998@gmail.com',
        icon: 'envelope'
    },
    {
        value: 'Almighty-Shogun',
        href: 'https://github.com/Almighty-Shogun',
        icon: 'github'
    },
    {
        value: '@alm1ghty_shogun',
        href: 'https://x.com/alm1ghty_shogun',
        icon: 'x-twitter'
    },
    {
        value: '@Almighty-Shogun',
        href: 'https://www.youtube.com/@Almighty-Shogun',
        icon: 'youtube'
    }
];
