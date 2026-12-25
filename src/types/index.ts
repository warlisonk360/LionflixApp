export type RootStackParamList = {
  Home: undefined;
  MovieDetails: { id: number | string };
  SerieDetails: { id: number | string };
  PlayerMovie: { id: number | string; title?: string };
  SeriePlayer: { id: number | string; temp: number | string; epid: number | string; title?: string; seasonLabel?: string };
  Search: undefined;
  Categorias: undefined;
  MovieForGenres: { genreId: number | string; genreName?: string };
  MyEps: { id: number | string };
  Collections: undefined;
  CollectionPlayer: { id: number | string };
};
