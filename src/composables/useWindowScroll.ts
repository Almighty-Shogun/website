import { computed, onBeforeUnmount, onMounted, ref, type Ref, type ComputedRef } from 'vue';

export default function (threshold: number = 0): UseWindowScroll {
    const isPastThreshold = computed(() => scrollY.value > threshold);

    const scrollY = ref<number>(0);

    function updatePosition(): void {
        scrollY.value = window.scrollY;
    }

    onMounted(() => {
        updatePosition();
        window.addEventListener('scroll', updatePosition, { passive: true });
    });

    onBeforeUnmount(() => window.removeEventListener('scroll', updatePosition));

    return {
        isPastThreshold,
        scrollY
    };
};

type UseWindowScroll = {
    isPastThreshold: ComputedRef<boolean>;
    scrollY: Ref<number>;
};
