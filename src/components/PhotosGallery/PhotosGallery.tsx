import type { Photo } from "../../types/photo";
import Grid from "../Grid/Grid";
import GridItem from "../GridItem/GridItem";
import PhotosGalleryItem from "../PhotosGalleryItem/PhotosGalleryItem";

interface PhotosGalleryProps {
  photos: Photo[];
  onSelect: (photo: Photo) => void;
}

export default function PhotosGallery({ photos, onSelect }: PhotosGalleryProps) {
  if (!photos || photos.length === 0) return null;

  return <Grid>{
    photos.map((item) => (
      <GridItem key={item.id}>
        <PhotosGalleryItem photo={item} onSelect={onSelect} />
      </GridItem>
    ))
  }</Grid>;
}
