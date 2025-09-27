import type { Photo } from "../../types/photo";
import placeholderImage from '../../assets/placeholder-image.jpg'

import styles from "./PhotosGalleryItem.module.css";

interface PhotosGalleryItemProps {
  photo: Photo;
  onSelect: (photo: Photo) => void;
}

export default function PhotosGalleryItem({ photo, onSelect }: PhotosGalleryItemProps) {

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, photo: Photo) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar" || e.code === "Space") {
      e.preventDefault();
      onSelect(photo);
    }
  }

  return (
    <div
      className={styles.thumb}
      style={{
        backgroundColor: photo.avg_color,
        borderColor: photo.avg_color,
      }}

      onClick={() => onSelect(photo)}
      onKeyDown={(e) => handleKeyDown(e, photo)}
      role="button" tabIndex={0}
      aria-label={photo.alt || "Photo"}
    >
      <img src={photo.src.large ?? placeholderImage}
        alt={photo.alt ?? "Photo not available"} loading="lazy" decoding="async" />
    </div>
  );
}
