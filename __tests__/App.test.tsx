import { episodeNumber, episodeSeason, getMovieId, getMovieTitle } from '../src/utils/media';
import type { Episode, Movie } from '../src/types';

test('media helpers read v1 movie shape', () => {
  const movie: Movie = {
    tmdb_id: 10,
    media: { title: 'Matrix', poster_path: '/p.jpg', backdrop_path: '/b.jpg', overview: 'desc' },
    playback: { url: 'https://example.com/play' },
  };
  expect(getMovieId(movie)).toBe(10);
  expect(getMovieTitle(movie)).toBe('Matrix');
});

test('episode helpers read v1 episode shape', () => {
  const ep: Episode = {
    season_number: 2,
    episode_number: 7,
    name: 'Ep 7',
    playback: { url: 'https://example.com/ep' },
  };
  expect(episodeSeason(ep)).toBe(2);
  expect(episodeNumber(ep)).toBe(7);
});
