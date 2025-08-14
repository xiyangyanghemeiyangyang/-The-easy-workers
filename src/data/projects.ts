import { Project, Category } from '../types';

export const categories: Category[] = [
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

export const projects: Project[] = [
    {
        id: '1',
        title: '个人博客网站',
        description: '使用 Next.js 和 Tailwind CSS 开发的响应式个人博客网站，支持暗黑模式',
        category: 'web',
        imageUrl: '/images/blog.jpg',
        link: 'https://example.com',
        tags: ['Next.js', 'React', 'Tailwind CSS']
    },
    {
        id: '2',
        title: '电商App设计',
        description: '基于用户研究的电商应用UI设计，包含完整的用户购物流程',
        category: 'mobile',
        imageUrl: '/images/ecommerce.jpg',
        tags: ['UI设计', 'UX设计', 'Figma']
    },
    {
        id: '3',
        title: '品牌VI设计',
        description: '某科技公司的品牌视觉识别系统设计，包含logo、名片、办公用品等',
        category: 'graphic',
        imageUrl: '/images/branding.jpg',
        tags: ['品牌设计', 'Logo设计', 'VI设计']
    }
];
