import axios from 'axios';
import { MovieType, TVType } from '../types/media';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.NEXT_PUBLIC_TMDB_AUTH_KEY;

if (!API_KEY) {
  throw new Error('TMDB API key is not defined in environment variables');
}

export const fetchTrending = async (mediaType: 'movie' | 'tv') => {
  console.log(`Fetching trending ${mediaType}s...`);

  const options = {
    method: 'GET',
    url: `${BASE_URL}/trending/${mediaType}/week`,
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  };

  try {
    const response = await axios.request(options);
    const results = response.data.results;
    console.log('...Done.');
    return mediaType === 'movie'
      ? (results as MovieType[])
      : (results as TVType[]);
  } catch (error) {
    console.log('...Error fetching trending movies:', error);
    return [];
  }
};
