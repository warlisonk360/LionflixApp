import type { Episode, Movie, Serie } from '../types';

export const getMovieId = (item?: Movie | null) => item?.tmdb_id ?? item?.id;
export const getMovieTitle = (item?: Movie | null) => item?.media?.title || 'Sem título';
export const getMoviePoster = (item?: Movie | null) => item?.media?.poster_path ?? undefined;
export const getMovieBackdrop = (item?: Movie | null) => item?.media?.backdrop_path ?? item?.media?.poster_path ?? undefined;
export const getMovieOverview = (item?: Movie | null) => item?.media?.overview || 'Sem sinopse disponível.';
export const getMovieLink = (item?: Movie | null) => item?.playback?.url ?? undefined;
export const getMovieRating = (item?: Movie | null) => item?.media?.vote_average;

export const getSerieId = (item?: Serie | null) => item?.tmdb_id ?? item?.id;
export const getSerieTitle = (item?: Serie | null) => item?.media?.title || 'Sem título';
export const getSeriePoster = (item?: Serie | null) => item?.media?.poster_path ?? undefined;
export const getSerieBackdrop = (item?: Serie | null) => item?.media?.backdrop_path ?? item?.media?.poster_path ?? undefined;
export const getSerieOverview = (item?: Serie | null) => item?.media?.overview || 'Sem sinopse disponível.';
export const getSerieSeasonsCount = (item?: Serie | null) => item?.seasons_count ?? undefined;
export const getSerieRating = (item?: Serie | null) => item?.media?.vote_average;

export const episodeSeason = (ep?: Episode | null) => ep?.season_number ?? 1;
export const episodeNumber = (ep?: Episode | null) => ep?.episode_number ?? 0;
export const episodeTitle = (ep?: Episode | null) =>
  ep?.name || (ep?.episode_number ? `Episódio ${ep.episode_number}` : 'Episódio');
export const episodeLink = (ep?: Episode | null) => ep?.playback?.url ?? undefined;
