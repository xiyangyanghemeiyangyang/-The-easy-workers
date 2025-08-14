import React, { useState, useEffect, useRef } from 'react';
import { Project, ProjectCardProps } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete, imageHeight = 320, onImageLoad }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all hover:shadow-xl">
            <div className="relative" style={{ height: imageHeight }}>
                <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-contain"
                    onLoadingComplete={({ naturalHeight, naturalWidth }) => {
                        onImageLoad?.(naturalHeight, naturalWidth);
                    }}
                />
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {project.title}
                    </h3>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(project)}
                            className="p-1 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                            编辑
                        </button>
                        <button
                            onClick={() => onDelete(project.id)}
                            className="p-1 text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                        >
                            删除
                        </button>
                    </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map((tag) => (
                        <span
                            key={tag}
                            className="inline-block bg-gray-200 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                {project.link && (
                    <Link
                        href={project.link}
                        className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center"
                    >
                        查看详情
                        <svg
                            className="w-4 h-4 ml-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </Link>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;
