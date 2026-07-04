type IconPathData = string | string[];

export type IconDefinition = {
    iconName: string;
    icon: [number, number, string[], string, IconPathData];
};

type Icon = [number, number, string[], string, IconPathData];
type IconRegistry = Partial<{ [key in string]: Icon; }>;
type Icons = Record<string, IconDefinition>;

export let iconRegistry: IconRegistry = {};

export function registerIcons(icons: Icons | readonly IconDefinition[]): void {
    iconRegistry = Object.values(icons).reduce((registry: IconRegistry, definition: IconDefinition) => {
        if (!definition) {
            return registry;
        }

        const { icon, iconName } = definition;
        registry[iconName] = icon;

        icon[2].forEach((alias) => {
            registry[alias] = icon;
        });

        return registry;
    }, { ...iconRegistry });
}
