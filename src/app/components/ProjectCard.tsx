import React from 'react';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  link?: string;
  tags?: string[];
}

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
  imageHeight?: number;
  onImageLoad?: (naturalHeight: number, naturalWidth: number) => void;
}

export default function ProjectCard({ project, onEdit, onDelete, imageHeight = 320, onImageLoad }: ProjectCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="relative" style={{ height: imageHeight, transition: 'height 0.3s ease' }}>
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          style={{ objectFit: 'contain' }}
          onLoadingComplete={({ naturalHeight, naturalWidth }) => {
            onImageLoad?.(naturalHeight, naturalWidth);
          }}
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {project.title}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(project)}
              className="p-1 text-sm text-blue-600 hover:text-blue-800"
            >
              编辑
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="p-1 text-sm text-red-600 hover:text-red-800"
            >
              删除
            </button>
          </div>
        </div>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-blue-600 hover:text-blue-800"
          >
            查看项目 →
          </a>
        )}
      </div>
    </div>
  );
}
