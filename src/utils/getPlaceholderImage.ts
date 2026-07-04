export default function (name: string): string {
    return `https://placehold.co/700x400/5a2a8a/fff?font=pt-sans&text=${encodeURIComponent(name)}`;
}
