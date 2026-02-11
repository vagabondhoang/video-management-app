import type { ProcessedVideo } from '../common/interfaces';
import styles from './videos-table.module.css';

type VideosTableProps = {
  videos: ProcessedVideo[];
  onEdit: (video: ProcessedVideo) => void;
  onDelete: (video: ProcessedVideo) => void;
};

export const VideosTable = ({ videos, onEdit, onDelete }: VideosTableProps) => (
  <div className={styles.wrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Video Name</th>
          <th>Author</th>
          <th>Categories</th>
          <th>Highest quality format</th>
          <th>Release Date</th>
          <th>Options</th>
        </tr>
      </thead>

      <tbody>
        {videos.map((video) => (
          <tr key={video.id}>
            <td>{video.name}</td>
            <td>{video.author}</td>
            <td>{video.categories.join(', ')}</td>
            <td>{video.highestFormat}</td>
            <td>{video.releaseDate}</td>
            <td>
              <div className={styles.actionsInner}>
                <button className={styles.edit} onClick={() => onEdit(video)}>
                  Edit
                </button>
                <button className={styles.delete} onClick={() => onDelete(video)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
