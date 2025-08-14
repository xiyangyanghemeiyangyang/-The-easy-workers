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
  description: string;
}

export interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
  imageHeight?: number;
  onImageLoad?: (naturalHeight: number, naturalWidth: number) => void;
}
