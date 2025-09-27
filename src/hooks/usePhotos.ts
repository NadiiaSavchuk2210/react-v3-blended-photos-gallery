import { useQuery } from "@tanstack/react-query";
import { getPhotos } from "../services/photos";

export const usePhotos = (query: string, page: number) => {
  return useQuery({
    queryKey: ["photos", query, page],
    queryFn: () => getPhotos(query, page),
    staleTime: 1000 * 60 * 5,
    retry: 2,
    enabled: !!query,
  });
};
