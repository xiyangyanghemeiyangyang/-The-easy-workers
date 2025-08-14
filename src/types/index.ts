export interface Project {
    id: string;
    title: string;
    description: string;
    category: string;
    imageUrl: string;
    link?: string;
    tags?: string[];
}

export interface Category {
    id: string;
    name: string;
    description?: string;
}
