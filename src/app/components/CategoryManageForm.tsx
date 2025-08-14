import React, { useState } from 'react';

interface Category {
  id: string;
  name: string;
  description: string;
}

interface CategoryManageFormProps {
  categories: Category[];
  onAddCategory: (category: Category) => void;
  onUpdateCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
}

export default function CategoryManageForm({
  categories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}: CategoryManageFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategory) {
      onUpdateCategory({ ...formData });
    } else {
      onAddCategory({ ...formData });
    }
    resetForm();
  };

  const handleEdit = (category: Category) => {
    setIsEditing(true);
    setSelectedCategory(category);
    setFormData(category);
  };

  const handleDelete = (categoryId: string) => {
    if (window.confirm('确定要删除这个分类吗？')) {
      onDeleteCategory(categoryId);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setSelectedCategory(null);
    setFormData({ id: '', name: '', description: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {isEditing ? '编辑分类' : '添加新分类'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            分类ID
          </label>
          <input
            type="text"
            value={formData.id}
            onChange={(e) => setFormData({...formData, id: e.target.value})}
            disabled={isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            分类名称
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            分类描述
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            required
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {isEditing ? '更新' : '添加'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              取消
            </button>
          )}
        </div>
      </form>

      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4">现有分类</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <div
              key={category.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
            >
              <div>
                <h4 className="font-medium">{category.name}</h4>
                <p className="text-sm text-gray-600">{category.description}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(category)}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
