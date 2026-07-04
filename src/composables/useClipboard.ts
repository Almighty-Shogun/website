import { type Ref, ref } from 'vue';

export default function (): UseClipboard {
    const isCopied = ref<boolean>(false);
    let resetTimeout: ReturnType<typeof setTimeout>;

    async function copy(value: unknown): Promise<void> {
        await navigator.clipboard.writeText(`${value}`);

        isCopied.value = true;

        clearTimeout(resetTimeout);
        resetTimeout = setTimeout(() => isCopied.value = false, 3000);
    }

    return {
        isCopied,
        copy
    };
}

type UseClipboard = {
    readonly isCopied: Ref<boolean>;

    copy(value: string): Promise<void>;
};
