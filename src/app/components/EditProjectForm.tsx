import React, { useState, useEffect } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  link?: string;
  tags?: string[];
}

interface Category {
  id: string;
  name: string;
  description: string;
}

interface EditProjectFormProps {
  project: Project | null;
  categories: Category[];
  onUpdate: (project: Project) => void;
  onCancel: () => void;
}

export default function EditProjectForm({
  project,
  categories,
  onUpdate,
  onCancel
}: EditProjectFormProps) {
  const [formData, setFormData] = useState<Project>({
    id: '',
    title: '',
    description: '',
    category: '',
    imageUrl: '',
    link: '',
    tags: []
  });

  useEffect(() => {
    if (project) {
      setFormData(project);
    }
  }, [project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tagsString = e.target.value;
    const tagsArray = tagsString.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    setFormData({...formData, tags: tagsArray});
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">编辑作品</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              标题
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              描述
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              分类
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              required
            >
              <option value="">选择分类</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              图片路径
            </label>
            <input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => {
                let imageUrl = e.target.value;
                // 如果不是完整的 URL 且不以斜杠开头，则添加斜杠
                if (!imageUrl.startsWith('http://') && 
                    !imageUrl.startsWith('https://') && 
                    !imageUrl.startsWith('/')) {
                  imageUrl = `/${imageUrl}`;
                }
                setFormData({...formData, imageUrl});
              }}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="/images/your-image.jpg"
              required
            />
            <p className="mt-1 text-sm text-gray-500">
              支持本地路径（如：images/photo.jpg）或完整的网址
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              项目链接（可选）
            </label>
            <input
              type="text"
              value={formData.link || ''}
              onChange={(e) => setFormData({...formData, link: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="https://your-project-link.com"
            />
            <p className="mt-1 text-sm text-gray-500">
              输入项目的在线访问地址（如果有）
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              标签（用逗号分隔）
            </label>
            <input
              type="text"
              value={formData.tags?.join(', ') || ''}
              onChange={handleTagsChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              placeholder="例如: React, TypeScript, Next.js"
            />
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              更新
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
