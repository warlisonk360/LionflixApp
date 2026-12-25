import axios from 'axios';
import { API_BASE, API_AUTH_TMDB, API_TMDB } from '@env';

export type Movie = {
  Id_Tmdb?: number | string;
  idTmdb?: number | string;
  id?: number | string;
  NameMovie?: string;
  Nome?: string;
  Poster?: string;
  poster_path?: string;
  Backdrop?: string;
  backdrop_path?: string;
  Overview?: string;
  overview?: string;
  Link?: string;
  LinkMovie?: string;
  Genres?: number[];
  Idade?: string;
  [key: string]: any;
};

export type Serie = {
  idTmdb?: number | string;
  id?: number | string;
  Nome?: string;
  name?: string;
  foto?: string;
  poster_path?: string;
  banner?: string;
  backdrop_path?: string;
  descricao?: string;
  overview?: string;
  Idade?: string;
  Total_Temporadas?: number | string;
  [key: string]: any;
};

export type Episode = {
  Ep?: string | number;
  Nome_Ep?: string;
  Temporadas?: string;
  Link?: string;
  [key: string]: any;
};

export type Collection = {
  title?: string;
  info?: Movie[];
  [key: string]: any;
};

export type Genre = {
  id: number;
  name: string;
};

export type AppVersionInfo = {
  msg: string;
  version?: string;
  versionName?: string;
  versionCode?: number | string;
  link?: string;
  ano?: number | string;
};

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

export const tmdb = axios.create({
  baseURL: API_TMDB || 'https://api.themoviedb.org/3',
  headers: {
    Authorization: API_AUTH_TMDB,
    accept: 'application/json',
  },
  timeout: 15000,
});

const asArray = <T,>(data: any): T[] => (Array.isArray(data) ? data : data ? [data] : []);

export const getTopTenMovies = async (): Promise<Movie[]> => asArray<Movie>((await api.get('/filmes/moviestopten')).data).map(normalizeMovie);
export const getRandomMovies = async (): Promise<Movie[]> => asArray<Movie>((await api.get('/filmes/random')).data).map(normalizeMovie);
export const getMovieByTmdbId = async (id: string | number): Promise<Movie | null> => {
  const data = asArray<Movie>((await api.post('/filmes/tmdb', { id })).data).map(normalizeMovie);
  if (data[0]) return data[0];
  // fallback: some backends expect idTmdb or only have the movie in list endpoints
  try {
    const data2 = asArray<Movie>((await api.post('/filmes/tmdb', { idTmdb: id })).data).map(normalizeMovie);
    if (data2[0]) return data2[0];
  } catch {}
  try {
    const top = await getTopTenMovies();
    const found = top.find((m) => String(m.Id_Tmdb ?? m.idTmdb ?? m.id) === String(id));
    if (found) return found;
  } catch {}
  return null;
};
const normalizeMovie = (m: any): Movie => {
  if (!m || typeof m !== 'object') return m;
  return {
    ...m,
    Id_Tmdb: m.Id_Tmdb ?? m.idTmdb ?? m.idtmdb ?? m.id_tmdb ?? m.id,
    idTmdb: m.idTmdb ?? m.Id_Tmdb ?? m.idtmdb ?? m.id_tmdb ?? m.id,
    id: m.id ?? m.Id_Tmdb ?? m.idTmdb ?? m.idtmdb ?? m.id_tmdb,
    NameMovie: m.NameMovie ?? m.Nome ?? m.nome ?? m.title ?? m.name,
    Nome: m.Nome ?? m.NameMovie ?? m.nome ?? m.title ?? m.name,
    Poster: m.Poster ?? m.poster ?? m.poster_path ?? m.foto ?? m.Foto,
    poster_path: m.poster_path ?? m.Poster ?? m.poster ?? m.foto ?? m.Foto,
    Backdrop: m.Backdrop ?? m.backdrop ?? m.backdrop_path,
    backdrop_path: m.backdrop_path ?? m.Backdrop ?? m.backdrop,
  };
};

export const searchMovies = async (filme: string): Promise<Movie[]> => {
  const data = (await api.post('/filmes/buscar', { filme })).data;
  return asArray<Movie>(data).map(normalizeMovie);
};
export const getMoviesByGenre = async (genre: number | string): Promise<Movie[]> => asArray<Movie>((await api.post('/filmes/genres', { genre })).data).map(normalizeMovie);
export const getMoviesForGenrePage = async (genre: number | string, page: number): Promise<{ items: Movie[]; totalPages: number }> => {
  const data = (await api.post('/filmes/moviesforgenres', { genre, page })).data;
  if (Array.isArray(data)) return { items: data.map(normalizeMovie), totalPages: 1 };
  return { items: asArray<Movie>(data?.items || []).map(normalizeMovie), totalPages: Number(data?.totalPages || 1) };
};
export const getCollections = async (): Promise<Collection[]> => (await api.get('/filmes/collection')).data || [];

export const getSeriesList = async (): Promise<Serie[]> => (await api.get('/series/lista')).data || [];
export const getSeriesById = async (id: string | number): Promise<Serie | null> => {
  // web uses /series/listaId, old app used /series/lista POST; try listaId then fallback
  try {
    const data = asArray<Serie>((await api.post('/series/listaId', { id })).data);
    if (data[0]) return data[0];
  } catch {}
  try {
    const data = asArray<Serie>((await api.post('/series/lista', { id })).data);
    if (data[0]) return data[0];
  } catch {}
  // fallback: find in list
  const all = await getSeriesList();
  return all.find((s) => String(s.idTmdb ?? s.id) === String(id)) ?? null;
};
export const getSeriesEpisodes = async (id: string | number): Promise<Episode[]> => (await api.post('/series/episodios', { id })).data || [];

export const getTmdbMovie = async (id: string | number) => (await tmdb.get(`/movie/${id}`, { params: { language: 'pt-BR' } })).data;
export const getTmdbTv = async (id: string | number) => (await tmdb.get(`/tv/${id}`, { params: { language: 'pt-BR' } })).data;
export const getTmdbMovieGenres = async (): Promise<Genre[]> => (await tmdb.get('/genre/movie/list', { params: { language: 'pt-BR' } })).data?.genres || [];

export const getAppVersionInfo = async (
  versionOrParams: string | { version?: string; versionName?: string; versionCode?: number | string },
): Promise<AppVersionInfo> => {
  const params =
    typeof versionOrParams === 'string'
      ? { version: versionOrParams, versionName: versionOrParams }
      : versionOrParams;

  const data = (await api.post('/version/app', params)).data || {};
  const versionName =
    typeof data.versionName === 'string'
      ? data.versionName
      : typeof data.version === 'string'
        ? data.version
        : params.versionName ?? params.version;
  const versionCode =
    typeof data.versionCode === 'number' || typeof data.versionCode === 'string'
      ? data.versionCode
      : params.versionCode;

  return {
    msg: String(data.msg ?? ''),
    version: versionName ? String(versionName) : undefined,
    versionName: versionName ? String(versionName) : undefined,
    versionCode,
    link: typeof data.link === 'string' ? data.link : undefined,
    ano: typeof data.ano === 'number' || typeof data.ano === 'string' ? data.ano : undefined,
  };
};

export const tmdbImage = (path?: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500') => {
  if (!path) return undefined;
  if (path.startsWith('http')) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
