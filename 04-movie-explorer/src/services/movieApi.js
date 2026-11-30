import axios from "axios";

const API_URL = "https://www.omdbapi.com/";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export async function searchMovies(query) {
  const response = await axios.get(API_URL, {
    params: {
      apikey: API_KEY,
      s: query,
      type: "movie",
    },
  });

  return response.data;
}