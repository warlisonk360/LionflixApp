import { APP_VERSION_CODE, APP_VERSION_NAME } from './appVersion';
import type {
  AppVersionInfo,
  Collection,
  Episode,
  Genre,
  Movie,
  Pagination,
  Serie,
} from '../types';

export type {
  AppVersionInfo,
  Collection,
  Episode,
  Genre,
  Movie,
  Pagination,
  Serie,
} from '../types';
import { API_BASE } from '../config/env';

const normalizeBaseUrl = (base: string) => base.replace(/\/+$/, '');
const BASE_URL = normalizeBaseUrl(API_BASE);

type AnyRecord = Record<string, unknown>;

const unwrap = <T>(payload: unknown): T => {
  if (payload && typeof payload === 'object' && 'data' in (payload as AnyRecord)) {
    return (payload as { data: T }).data;
  }
  return payload as T;
};

const unwrapList = <T>(payload: unknown): T[] => {
  const data = unwrap<unknown>(payload);
  if (Array.isArray(data)) {return data as T[];}
  if (data && typeof data === 'object') {
    const rec = data as AnyRecord;
    if (Array.isArray(rec.items)) {return rec.items as T[];}
    if (Array.isArray(rec.results)) {return rec.results as T[];}
  }
  return [];
};

const unwrapPaginated = <T>(payload: unknown): { items: T[]; pagination?: Pagination } => {
  if (Array.isArray(payload)) {return { items: payload as T[] };}
  if (payload && typeof payload === 'object') {
    const rec = payload as AnyRecord;
    const data = rec.data;
    const pagination = (rec.pagination as Pagination | undefined) || undefined;
    if (Array.isArray(data)) {return { items: data as T[], pagination };}
    if (data && typeof data === 'object') {
      const drec = data as AnyRecord;
      if (Array.isArray(drec.items)) {return { items: drec.items as T[], pagination };}
      if (Array.isArray(drec.results)) {return { items: drec.results as T[], pagination };}
    }
    if (Array.isArray(rec.items)) {return { items: rec.items as T[], pagination };}
  }
  return { items: unwrapList<T>(payload) };
};

const request = async <T>(path: string, params?: Record<string, unknown>): Promise<T> => {
  const base = `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
  const query = params
    ? Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
      .join('&')
    : '';
  const url = query ? `${base}?${query}` : base;
  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as T;
};

export type HomeData = {
  banners?: Movie[];
  featured_movies?: Movie[];
  featured_series?: Serie[];
  collections_preview?: Collection[];
};

export type MoviesQuery = {
  q?: string;
  query?: string;
  page?: number;
  page_size?: number;
  sort?: string;
  genre_id?: number | string;
};

export type SeriesQuery = {
  q?: string;
  query?: string;
  page?: number;
  page_size?: number;
  type?: string;
};

export const getHome = async (): Promise<HomeData> => {
  const res = await request<unknown>('/v1/home');
  return unwrap<HomeData>(res) || {};
};

export const getFeaturedMovies = async (limit = 10): Promise<Movie[]> => {
  const res = await request<unknown>('/v1/movies/featured', { limit });
  return unwrapList<Movie>(res);
};

export const getRandomMovies = async (limit = 10): Promise<Movie[]> => {
  const res = await request<unknown>('/v1/movies/random', { limit });
  return unwrapList<Movie>(res);
};

export const getMovies = async (params: MoviesQuery = {}): Promise<{ items: Movie[]; pagination?: Pagination }> => {
  const res = await request<unknown>('/v1/movies', params as Record<string, unknown>);
  return unwrapPaginated<Movie>(res);
};

export const searchMovies = async (query: string, page = 1, pageSize = 20): Promise<{ items: Movie[]; pagination?: Pagination }> => {
  return getMovies({ q: query, query, page, page_size: pageSize });
};

export const getMovieById = async (tmdbId: number | string): Promise<Movie | null> => {
  const res = await request<unknown>(`/v1/movies/${encodeURIComponent(String(tmdbId))}`);
  return unwrap<Movie>(res) ?? null;
};

export const getMovieGenres = async (): Promise<Genre[]> => {
  const res = await request<unknown>('/v1/genres/movies');
  return unwrapList<Genre>(res);
};

export const getMoviesByGenre = async (
  genreId: number | string,
  page = 1,
  pageSize = 20,
): Promise<{ items: Movie[]; pagination?: Pagination }> => {
  const res = await request<unknown>(`/v1/movies/genres/${encodeURIComponent(String(genreId))}`, {
    page,
    page_size: pageSize,
  });
  const result = unwrapPaginated<Movie>(res);
  if (result.items.length > 0 || result.pagination) {return result;}
  return getMovies({ genre_id: genreId, page, page_size: pageSize });
};

type RawCollection = Collection & { title?: string; movies?: Movie[] };

const normalizeCollection = (c: RawCollection | null | undefined): Collection | null => {
  if (!c) {return null;}
  const items = Array.isArray(c.items) ? c.items : Array.isArray(c.movies) ? c.movies : [];
  return { ...c, name: c.name || c.title, items };
};

export const getCollections = async (): Promise<Collection[]> => {
  const res = await request<unknown>('/v1/collections');
  return unwrapList<RawCollection>(res).map((c) => normalizeCollection(c)).filter((c): c is Collection => c !== null);
};

export const getCollectionById = async (slugOrId: number | string): Promise<Collection | null> => {
  const res = await request<unknown>(`/v1/collections/${encodeURIComponent(String(slugOrId))}`);
  return normalizeCollection(unwrap<RawCollection>(res));
};

export const getSeriesList = async (params: SeriesQuery = {}): Promise<{ items: Serie[]; pagination?: Pagination }> => {
  const res = await request<unknown>('/v1/series', params as Record<string, unknown>);
  return unwrapPaginated<Serie>(res);
};

export const getSeriesById = async (tmdbId: number | string): Promise<Serie | null> => {
  const res = await request<unknown>(`/v1/series/${encodeURIComponent(String(tmdbId))}`);
  return unwrap<Serie>(res) ?? null;
};

export const getSeriesEpisodes = async (tmdbId: number | string, season?: number | string): Promise<Episode[]> => {
  const res = await request<unknown>(`/v1/series/${encodeURIComponent(String(tmdbId))}/episodes`, {
    season: season === undefined || season === '' ? undefined : season,
  });
  return unwrapList<Episode>(res);
};

export const getAppVersionInfo = async (): Promise<AppVersionInfo> => {
  const payload = {
    platform: 'android',
    current_version: APP_VERSION_NAME,
    current_build: APP_VERSION_CODE,
  };

  // API v1: tenta POST (contrato atual) e cai para GET por compatibilidade.
  try {
    const base = `${BASE_URL}/v1/app/version/check`;
    const postRes = await fetch(base, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (postRes.ok) {
      return (unwrap<AppVersionInfo>((await postRes.json()) as unknown) || {}) as AppVersionInfo;
    }
    if (postRes.status !== 405 && postRes.status !== 404) {
      throw new Error(`HTTP ${postRes.status}`);
    }
  } catch (e) {
    // continua para fallback GET abaixo quando fizer sentido
    if (e instanceof Error && /^HTTP \d+/.test(e.message) && !/HTTP (404|405)/.test(e.message)) {
      throw e;
    }
  }

  const res = await request<unknown>('/v1/app/version/check', payload);
  return (unwrap<AppVersionInfo>(res) || {}) as AppVersionInfo;
};

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';
export const tmdbImage = (path?: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500') => {
  if (!path) {return undefined;}
  if (path.startsWith('http://') || path.startsWith('https://')) {return path;}
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${TMDB_IMAGE_BASE}/${size}${normalized}`;
};
