import { ProcessedVideo } from '../common/interfaces';
import { buildCategoryMap, getHighestQualityFormat, generateVideoId } from '../common/utils/video';

import type { Author, Video, Category } from '../common/interfaces';

const API_URL = process.env.REACT_APP_API || "http://localhost:3001";

export const buildVideos = (
  authors: Author[],
  categories: Category[]
): ProcessedVideo[] => {
  const categoryMap = buildCategoryMap(categories);

  return authors.flatMap((author) =>
    author.videos.map((video) => ({
      id: video.id,
      name: video.name,
      author: author.name,
      authorId: author.id,
      categories: video.catIds
        .map((id) => categoryMap[id])
        .filter(Boolean),
      categoryIds: video.catIds,
      highestFormat: getHighestQualityFormat(video.formats),
      releaseDate: video.releaseDate
    }))
  );
};


/* ========= ADD VIDEO ========= */
export const addVideoToAuthor = async (
  authors: Author[],
  author: Author,
  video: Omit<Video, "id">
): Promise<Author> => {
  const newId = generateVideoId(authors);

  const updatedAuthor: Author = {
    ...author,
    videos: [...author.videos, { ...video, id: newId }]
  };

  const res = await fetch(`${API_URL}/authors/${author.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedAuthor)
  });

  if (!res.ok) {
    throw new Error("Failed to add video");
  }

  return updatedAuthor;
};


/* ========= UPDATE VIDEO ========= */
export const updateVideo = async (
  authors: Author[],
  authorId: number,
  updatedVideo: Video
) => {
  const author = authors.find(a => a.id === authorId);
  if (!author) throw new Error('Author not found');

  const index = author.videos.findIndex(v => v.id === updatedVideo.id);
  if (index === -1) throw new Error('Video not found');

  author.videos[index] = updatedVideo;

  await fetch(`${API_URL}/authors/${authorId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(author),
  });
};

/* ========= DELETE VIDEO ========= */

export const deleteVideo = async (
  authors: Author[],
  authorId: number,
  videoId: number
): Promise<Author[]> => {
  const updatedAuthors = authors.map((author) => {
    if (author.id !== authorId) return author;

    return {
      ...author,
      videos: author.videos.filter((v) => v.id !== videoId),
    };
  });

  const updatedAuthor = updatedAuthors.find((a) => a.id === authorId);
  if (!updatedAuthor) return authors;

  await fetch(`${API_URL}/authors/${authorId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedAuthor),
  });

  return updatedAuthors;
};
