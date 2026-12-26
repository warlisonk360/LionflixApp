export type RootStackParamList = {
  Home: undefined;
  MovieDetails: { id: number | string };
  Series: undefined;
  SerieDetails: { id: number | string };
  PlayerMovie: { id: number | string; title?: string };
  SeriePlayer: {
    id: number | string;
    temp: number | string;
    epid: number | string;
    title?: string;
    seasonLabel?: string;
  };
  Search: undefined;
  Categorias: undefined;
  MovieForGenres: { genreId: number | string; genreName?: string };
  MyEps: { id: number | string };
  Collections: undefined;
  CollectionPlayer: { id: number | string };
};

export type MediaGenre = {
  id: number;
  name: string;
};

export type Media = {
  title?: string | null;
  original_title?: string | null;
  overview?: string | null;
  year?: number | string | null;
  age_rating?: string | null;
  genres?: MediaGenre[];
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number | null;
};

export type Playback = {
  url?: string | null;
  provider?: string | null;
  subtitle_available?: boolean | null;
};

export type Movie = {
  id?: number | string;
  tmdb_id?: number | string;
  media?: Media | null;
  playback?: Playback | null;
};

export type Serie = {
  id?: number | string;
  tmdb_id?: number | string;
  type?: string | null;
  kind?: string | null;
  media?: Media | null;
  seasons_count?: number | null;
};

export type Episode = {
  id?: number | string;
  series_tmdb_id?: number | string;
  season_number: number;
  episode_number: number;
  name?: string | null;
  playback?: Playback | null;
};

export type Collection = {
  id?: number | string;
  slug?: string;
  name?: string;
  items?: Movie[];
};

export type Genre = {
  id: number;
  name: string;
};

export type Pagination = {
  page: number;
  page_size: number;
  total?: number;
  total_pages?: number;
};

export type AppVersionInfo = {
  platform?: string;
  latest_version?: string | null;
  latest_build?: number | string | null;
  minimum_supported_build?: number | string | null;
  update_available?: boolean;
  update_required?: boolean;
  download_url?: string | null;
  release_year?: number | string | null;
  message?: string | null;
};
