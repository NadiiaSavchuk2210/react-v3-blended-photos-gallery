import axios from "axios";
import type { GetPhotosResponse } from "../types/photo";
import { API_BASE_URL, API_KEY } from "../constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: API_KEY,
  },
});

export const getPhotos = async (
  query: string,
  page: number,
  perPage = 15,
  orientation: "landscape" | "portrait" = "landscape"
): Promise<GetPhotosResponse> => {
  try {
    const response = await api.get<GetPhotosResponse>("search", {
      params: { query, page, per_page: perPage, orientation },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching photos:", error);
    throw error;
  }
};
