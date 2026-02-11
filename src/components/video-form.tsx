import { useEffect, useState } from 'react';

import type { Author, Category, VideoSubmitPayload, ProcessedVideo } from '../common/interfaces';
import { Button } from './button';

import styles from './video-form.module.css';

type Props = {
  authors: Author[];
  categories: Category[];
  editingVideo: ProcessedVideo | null;
  onCancel: () => void;
  onSubmit: (payload: VideoSubmitPayload) => Promise<void>;
};

export const VideoForm = ({ authors, categories, editingVideo, onCancel, onSubmit }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState('');
  const [authorId, setAuthorId] = useState<number | ''>('');
  const [categoryIds, setCategoryIds] = useState<number[]>([]);

  const isValid = name.trim().length > 0 && authorId !== '' && categoryIds.length > 0;

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const values = Array.from(e.target.selectedOptions).map((o) => Number(o.value));
    setCategoryIds(values);
  };

  useEffect(() => {
    if (editingVideo) {
      setName(editingVideo.name);
      setAuthorId(editingVideo.authorId);
      setCategoryIds(editingVideo.categoryIds || []);
    }
  }, [editingVideo]);

  const handleSubmit = async () => {
    if (!isValid) return;

    setIsSubmitting(true);

    try {
      if (editingVideo) {
        const author = authors.find((a) => a.id === editingVideo.authorId)!;
        const video = author.videos.find((v) => v.id === editingVideo.id)!;

        await onSubmit({
          authorId: Number(authorId),
          video: {
            ...video,
            name,
            catIds: categoryIds,
          },
        });
        // in real app, we should use a better notification system like toasts
        alert('Video saved successfully');
      } else {
        await onSubmit({
          authorId: Number(authorId),
          video: {
            name,
            catIds: categoryIds,
            formats: {
              one: { res: '1080p', size: 1000 },
            },
            releaseDate: new Date().toISOString().split('T')[0],
          },
        });
        // in real app, we should use a better notification system like toasts
        alert('Video created successfully');
      }
    } catch (error) {
      // in real app, we should use a better notification system like toasts
      alert('Something went wrong');

      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>{!editingVideo ? 'Add video' : 'Edit video'}</h1>

      <div className={styles.field}>
        <label>Video name</label>
        <input value={name} placeholder="Video name" onChange={(e) => setName(e.target.value)} />
      </div>

      <div className={styles.field}>
        <label>Video author</label>
        <select value={authorId} onChange={(e) => setAuthorId(Number(e.target.value))} disabled={!!editingVideo}>
          <option value="">Select author</option>
          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label>Video category</label>
        <select multiple value={categoryIds.map(String)} onChange={handleCategoryChange}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <small>Hold Ctrl (Windows) or Cmd (Mac) to select multiple</small>
        {categoryIds.length === 0 && <small className={styles.error}>Please select at least one category</small>}
      </div>

      <div className={styles.actions}>
        <Button primary disabled={!isValid} onClick={handleSubmit}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  );
};
