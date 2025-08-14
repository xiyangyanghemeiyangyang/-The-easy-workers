'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AddProjectForm from '@/components/AddProjectForm';
import CategoryManageForm from './components/CategoryManageForm';
import EditProjectForm from './components/EditProjectForm';
import ProjectCard from './components/ProjectCard';
import LoginForm from './components/LoginForm';
import { useAuth } from './contexts/AuthContext';
import type { Project, Category } from '@/types';

// 本地存储键
const getProjectsStorageKey = (userId: string) => `portfolio-projects-${userId}`;
const getCategoriesStorageKey = (userId: string) => `portfolio-categories-${userId}`;

// 初始分类数据
const defaultCategories: Category[] = [
  { 
    id: 'web',
    name: '网页设计',
    description: '响应式网站设计和开发'
  },
  { 
    id: 'mobile',
    name: '移动应用',
    description: '移动应用界面设计与开发'
  },
  { 
    id: 'graphic',
    name: '平面设计',
    description: '品牌设计、海报等平面作品'
  }
];

const initialProjects: Project[] = [
  {
    id: '1',
    title: '个人博客网站',
    description: '使用 Next.js 和 Tailwind CSS 开发的响应式个人博客网站，支持暗黑模式',
    category: 'web',
    imageUrl: '/images/3.jpg',
    link: '#',
    tags: ['Next.js', 'React', 'Tailwind CSS']
  },
  {
    id: '2',
    title: '电商App设计',
    description: '基于用户研究的电商应用UI设计，包含完整的用户购物流程',
    category: 'mobile',
    imageUrl: '/images/4.jpg',
    tags: ['UI设计', 'UX设计', 'Figma']
  }
];

// 添加本地存储相关的函数
const STORAGE_KEY = 'portfolio-projects';

const saveProjectsToStorage = (projects: Project[], userId: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(getProjectsStorageKey(userId), JSON.stringify(projects));
  }
};

const loadProjectsFromStorage = (userId: string): Project[] => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(getProjectsStorageKey(userId));
    if (saved) {
      return JSON.parse(saved);
    }
  }
  return initialProjects;
};

// 分类过滤器组件
function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}) {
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
}

// 主页面组件
export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [imageHeights, setImageHeights] = useState<{ [key: string]: number }>({});
  const [categories, setCategories] = useState(defaultCategories);

  // 添加 useEffect 来加载保存的数据
  // 加载项目和分类数据
  useEffect(() => {
    if (user) {
      // 加载项目数据
      const savedProjects = loadProjectsFromStorage(user.id);
      setProjects(savedProjects);

      // 加载分类数据
      const savedCategories = localStorage.getItem(getCategoriesStorageKey(user.id));
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories));
      }
    } else {
      setProjects([]);
      setCategories(defaultCategories);
    }
  }, [user]);

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  // 添加新分类
  const handleAddCategory = (newCategory: Category) => {
    if (!user) return;
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    localStorage.setItem(getCategoriesStorageKey(user.id), JSON.stringify(updatedCategories));
  };

  // 更新分类
  const handleUpdateCategory = (updatedCategory: Category) => {
    if (!user) return;
    const updatedCategories = categories.map((category: Category) => 
      category.id === updatedCategory.id ? updatedCategory : category
    );
    setCategories(updatedCategories);
    localStorage.setItem(getCategoriesStorageKey(user.id), JSON.stringify(updatedCategories));
  };

  // 删除分类
  const handleDeleteCategory = (categoryId: string) => {
    if (!user) return;
    // 删除分类
    const updatedCategories = categories.filter((category: Category) => category.id !== categoryId);
    setCategories(updatedCategories);
    localStorage.setItem(getCategoriesStorageKey(user.id), JSON.stringify(updatedCategories));
    
    // 同时删除属于该分类的所有作品
    const updatedProjects = projects.filter((project: Project) => project.category !== categoryId);
    setProjects(updatedProjects);
    saveProjectsToStorage(updatedProjects, user.id);
    
    // 如果当前选中的是被删除的分类，则切换到"全部"视图
    if (selectedCategory === categoryId) {
      setSelectedCategory('all');
    }
  };

  // 修改 handleAddProject 函数
  const handleAddProject = (newProject: Omit<Project, 'id'>) => {
    if (!user) return;
    const projectWithId = {
      ...newProject,
      id: Date.now().toString(), // 使用时间戳作为唯一ID
      userId: user.id // 添加用户ID
    };
    const updatedProjects = [...projects, projectWithId];
    setProjects(updatedProjects);
    saveProjectsToStorage(updatedProjects, user.id);
  };

  // 更新作品
  const handleUpdateProject = (updatedProject: Project) => {
    if (!user) return;
    const updatedProjects = projects.map((project: Project) => 
      project.id === updatedProject.id ? { ...updatedProject, userId: user.id } : project
    );
    setProjects(updatedProjects);
    saveProjectsToStorage(updatedProjects, user.id);
    setEditingProject(null); // 关闭编辑表单
  };

  // 删除作品
  const handleDeleteProject = (projectId: string) => {
    if (!user) return;
    if (window.confirm('确定要删除这个作品吗？')) {
      const updatedProjects = projects.filter((project: Project) => project.id !== projectId);
      setProjects(updatedProjects);
      saveProjectsToStorage(updatedProjects, user.id);
    }
  };

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <main className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  我的作品集
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  欢迎回来，{user?.name}
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowAddForm(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  添加作品
                </button>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                >
                  退出登录
                </button>
              </div>
            </div>
            
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                分类管理
              </h2>
              <CategoryManageForm
                categories={categories}
                onAddCategory={handleAddCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            </div>
            
            <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
              展示我的设计与开发作品，包括网页设计、移动应用和平面设计等多个领域的项目。
            </p>
            
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project}
                  onEdit={setEditingProject}
                  onDelete={handleDeleteProject}
                  imageHeight={imageHeights[project.id] ?? 320}
                  onImageLoad={(naturalHeight: number, naturalWidth: number) => {
                    // 根据图片的原始比例计算合适的高度
                    const containerWidth = window.innerWidth > 1024 ? 400 : window.innerWidth > 640 ? 300 : window.innerWidth - 32;
                    const calculatedHeight = (containerWidth * naturalHeight) / naturalWidth;
                    setImageHeights(prev => ({
                      ...prev,
                      [project.id]: Math.min(calculatedHeight, 500) // 设置最大高度为 500px
                    }));
                  }}
                />
              ))}
            </div>

            {editingProject && (
              <EditProjectForm
                project={editingProject}
                categories={categories}
                onUpdate={handleUpdateProject}
                onCancel={() => setEditingProject(null)}
              />
            )}
          </div>
        </main>
      </div>

      {showAddForm && (
        <AddProjectForm
          categories={categories}
          onAddProject={handleAddProject}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </>
  );
}
