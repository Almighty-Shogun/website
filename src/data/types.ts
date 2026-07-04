export type NavigationItem = {
    label: string;
    to: string;
    icon: string;
};

export type Fact = {
    icon: string;
    value: string;
    label: string;
};

export type Game = {
    name: string;
    href: string;
    icon: string;
    skipRadius?: boolean;
};

export type Skill = {
    label: string;
    icon: string;
    color: string;
};

export type Social = {
    value: string;
    href?: string;
    icon: string;
    onClick?: () => void;
};

export type Profile = {
    shortName: string;
    avatar: string;
    summary: string;
    origin: string;
};

export type Project = {
    name: string;
    image: string;
    description: string;
    links: {
        icon: string;
        label: string;
        href: string;
    }[];
};

export type ProjectType = 'featured' | 'portfolio' | 'openSource' | 'libraries';

export type Projects = Record<ProjectType, Project[]>;
