import { Category } from '../types';

interface CategoryFilterProps {
    categories: Category[];
    selectedCategory: string;
    onSelectCategory: (categoryId: string) => void;
}

export const CategoryFilter = ({
    categories,
    selectedCategory,
    onSelectCategory,
}: CategoryFilterProps) => {
    return (
        <div className="flex flex-wrap gap-4 mb-8">
            <button
                onClick={() => onSelectCategory('all')}
                className={`px-4 py-2 rounded-full transition-colors ${
                    selectedCategory === 'all'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
            >
                全部作品
            </button>
            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    className={`px-4 py-2 rounded-full transition-colors ${
                        selectedCategory === category.id
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                    title={category.description}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
};
