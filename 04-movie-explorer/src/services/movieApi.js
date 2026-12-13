import axios from "axios";

const API_URL = "https://www.omdbapi.com/";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export async function searchMovies(query,page=1) {
  const response = await axios.get(API_URL, {
    params: {
      apikey: API_KEY,
      s: query,
      type: "movie",
      page:page,
    },
  });

  return response.data;
}
export async function movieDetail(imdbId){
  const response = await axios.get(API_URL,{
    params:{
      apikey : API_KEY,
      i : imdbId,
      plot:"full",
    }
  })
  return response.data
}