import { useEffect, useState, useMemo } from 'react';

import type { ProcessedVideo, Author, Category, Video, VideoSubmitPayload } from './common/interfaces';
import { buildVideos } from './services/videos';
import { getAuthors } from './services/authors';
import { getCategories } from './services/categories';
import { VideosTable } from './components/videos-table';
import { Button } from './components/button';
import { SearchInput } from './components/search-input';
import { useDebounce } from './common/useDebounce';
import { VideoForm } from './components/video-form';

import { addVideoToAuthor, updateVideo, deleteVideo } from './services/videos';

import styles from './app.module.css';

type Page = 'LIST' | 'FORM';

export const App = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState<Page>('LIST');
  const [editing, setEditing] = useState<ProcessedVideo | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    Promise.all([getAuthors(), getCategories()]).then(([authorsRes, categoriesRes]) => {
      setAuthors(authorsRes);
      setCategories(categoriesRes);
    });
  }, []);

  const videos = useMemo(() => buildVideos(authors, categories), [authors, categories]);

  const filteredVideos = useMemo(() => {
    if (!debouncedSearch.trim()) return videos;

    const keyword = debouncedSearch.toLowerCase();

    return videos.filter((video) => {
      const searchableText = `
        ${video.name}
        ${video.author}
        ${video.categories.join(' ')}
      `.toLowerCase();

      return searchableText.includes(keyword);
    });
  }, [videos, debouncedSearch]);

  const handleAddVideo = async (author: Author, video: Omit<Video, 'id'>) => {
    const updatedAuthor = await addVideoToAuthor(authors, author, video);

    const updatedAuthors = authors.map((a) => (a.id === updatedAuthor.id ? updatedAuthor : a));

    setAuthors(updatedAuthors);
  };

  const handleEdit = (video: ProcessedVideo) => {
    setEditing(video);
    setPage('FORM');
  };

  const handleUpdateVideo = async (authorId: number, video: Video) => {
    await updateVideo(authors, authorId, video);

    const updatedAuthors = authors.map((a) => {
      if (a.id !== authorId) return a;

      return {
        ...a,
        videos: a.videos.map((v) => (v.id === video.id ? video : v)),
      };
    });

    setAuthors(updatedAuthors);
  };

  const handleSubmit = async (payload: VideoSubmitPayload) => {
    const author = authors.find((a) => a.id === payload.authorId);
    if (!author) return;

    if (editing) {
      await handleUpdateVideo(payload.authorId, payload.video as Video);
    } else {
      await handleAddVideo(author, payload.video);
    }

    setPage('LIST');
    setEditing(null);
  };

  const handleDeleteVideo = async (video: ProcessedVideo) => {
    // in real app, we should use a better confirmation system like modals
    const confirmed = window.confirm(`Are you sure you want to delete "${video.name}"?`);
    if (!confirmed) return;

    try {
      const updatedAuthors = await deleteVideo(authors, video.authorId, video.id);
      setAuthors(updatedAuthors);
    } catch {
      alert('Failed to delete video');
    }
  };

  return (
    <>
      <header className={styles.header}>
        Videos
        <Button
          primary
          onClick={() => {
            setPage('FORM');
            setEditing(null);
          }}>
          Add video
        </Button>
      </header>

      <main className={styles.main}>
        {page === 'LIST' && (
          <>
            <h1>VManager Demo v0.0.1</h1>

            <SearchInput value={search} onChange={setSearch} placeholder="Search by video, author or category..." />

            <VideosTable videos={filteredVideos} onEdit={handleEdit} onDelete={handleDeleteVideo} />
          </>
        )}
        {page === 'FORM' && (
          <VideoForm
            authors={authors}
            categories={categories}
            onCancel={() => setPage('LIST')}
            onSubmit={handleSubmit}
            editingVideo={editing}
          />
        )}
      </main>

      <footer className={styles.footer}>VManager Demo v0.0.1</footer>
    </>
  );
};
