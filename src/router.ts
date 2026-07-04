import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import AboutView from '@/views/AboutView.vue';
import WorkView from '@/views/WorkView.vue';
import ContactView from '@/views/ContactView.vue';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: { title: 'Almighty Shogun | Web & App Developer' }
    },
    {
        path: '/about',
        name: 'about',
        component: AboutView,
        meta: { title: 'About | Almighty Shogun' }
    },

    {
        path: '/work',
        name: 'work',
        component: WorkView,
        meta: { title: 'Work | Almighty Shogun' }
    },
    {
        path: '/contact',
        name: 'contact',
        component: ContactView,
        meta: { title: 'Contact | Almighty Shogun' }
    }
];

export const router = createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return window.scrollTo({ top: -20, left: 0, behavior: 'smooth' });
    },
    routes
});

router.afterEach((to) => {
    document.title = typeof to.meta.title === 'string' ? to.meta.title : 'Almighty Shogun';
});
