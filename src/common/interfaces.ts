export interface Category {
  id: number;
  name: string;
}

export interface Video {
  id: number;
  catIds: number[];
  name: string;
  releaseDate: string;
  formats: Record<string, { res: string; size: number }>;
}

export interface Author {
  id: number;
  name: string;
  videos: Video[];
}

export interface ProcessedVideo {
  id: number;
  name: string;
  author: string;
  categories: string[];
  highestFormat: string;
  releaseDate: string;
  authorId: number;
  categoryIds: number[];
}

export type AddVideoPayload = {
  authorId: number;
  video: Omit<Video, "id">;
};

export type UpdateVideoPayload = {
  authorId: number;
  video: Video;
}

export type VideoSubmitPayload = AddVideoPayload | UpdateVideoPayload;

