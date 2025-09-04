export type CategoryId =
    | 'all'
    | 'sports'
    | 'business'
    | 'montserrat'
    | 'technology'
    | 'science'
    | 'world'
    | 'entertainment';

export interface Category {
    id: CategoryId;
    label: string;
}

export const categories: Category[] = [
    { id: 'all', label: 'All News' },
    { id: 'sports', label: 'Sports' },
    { id: 'business', label: 'Business' },
    { id: 'montserrat', label: 'Montserrat' },
    { id: 'technology', label: 'Technology' },
    { id: 'science', label: 'Science' },
    { id: 'world', label: 'World' },
    { id: 'entertainment', label: 'Entertainment' },
];