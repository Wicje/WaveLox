export interface UpdateType {
  id: number;
  title: string;
  image?: string;
  trailer?: string;
  countdown?: string;
}

export const updatesData: UpdateType[] = [
  {
    id: 1,
    title: 'New Movie Trailer',
    image: '/images/hero/overlay1-movie-still1.jpg',
    trailer: '/videos/trailer-placeholder.mp4',
  },
  {
    id: 2,
    title: 'Upcoming Release',
    countdown: 'Countdown: 30 days',
  },
];
