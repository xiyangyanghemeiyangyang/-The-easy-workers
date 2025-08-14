'use client';

import { useState } from 'react';
import { Category } from '@/types';

interface CategoryManageFormProps {
  categories: Category[];
  onUpdateCategories: (categories: Category[]) => void;
  onClose: () => void;
}

export default function CategoryManageForm({
  categories,
  onUpdateCategories,
  onClose
}: CategoryManageFormProps) {
  const [editableCategories, setEditableCategories] = useState<Category[]>(categories);
  const [newCategory, setNewCategory] = useState({ id: '', name: '', description: '' });

  const handleCategoryChange = (index: number, field: keyof Category, value: string) => {
    const updatedCategories = [...editableCategories];
    updatedCategories[index] = {
      ...updatedCategories[index],
      [field]: field === 'id' ? value.toLowerCase().replace(/\s+/g, '-') : value
    };
    setEditableCategories(updatedCategories);
  };

  const handleAddCategory = () => {
    if (!newCategory.id || !newCategory.name) return;
    setEditableCategories([...editableCategories, {
      ...newCategory,
      id: newCategory.id.toLowerCase().replace(/\s+/g, '-')
    }]);
    setNewCategory({ id: '', name: '', description: '' });
  };

  const handleDeleteCategory = (index: number) => {
    const updatedCategories = editableCategories.filter((_, i) => i !== index);
    setEditableCategories(updatedCategories);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCategories(editableCategories);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">管理分类</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4">
            {editableCategories.map((category, index) => (
              <div key={index} className="flex gap-4 items-start bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={category.id}
                    onChange={(e) => handleCategoryChange(index, 'id', e.target.value)}
                    placeholder="分类ID"
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
                    required
                  />
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => handleCategoryChange(index, 'name', e.target.value)}
                    placeholder="分类名称"
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
                    required
                  />
                  <input
                    type="text"
                    value={category.description || ''}
                    onChange={(e) => handleCategoryChange(index, 'description', e.target.value)}
                    placeholder="分类描述（可选）"
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(index)}
                  className="text-red-500 hover:text-red-700 dark:text-red-400"
                >
                  删除
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">添加新分类</h3>
            <div className="space-y-2">
              <input
                type="text"
                value={newCategory.id}
                onChange={(e) => setNewCategory({ ...newCategory, id: e.target.value })}
                placeholder="分类ID"
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
              />
              <input
                type="text"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                placeholder="分类名称"
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
              />
              <input
                type="text"
                value={newCategory.description || ''}
                onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                placeholder="分类描述（可选）"
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-600 dark:border-gray-500"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                添加分类
              </button>
            </div>
          </div>

          <div className="flex justify-end space-x-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              保存更改
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
