export interface Photo {
  id: number;
  avg_color: string;
  alt: string;
  src: {
    large: string;
    original: string;
  };
}

export interface GetPhotosResponse {
  photos: Photo[];
  total_results: number;
  per_page: number;
}
