// Gervigögn fyrir wireframe-ið – í raunverulegu verkefni kæmu þau úr API.

export interface DateOption {
  id: number;
  label: string;
  long: string;
}

export interface Movie {
  id: string;
  title: string;
  duration: string;
  rating: string;
  genre: string;
  description: string;
}

export interface Showtime {
  id: string;
  movieId: string;
  dateId: number;
  time: string;
  hall: string;
  format: string;
  price: number;
}

export interface HallLayout {
  rows: string[];
  seatsPerRow: number;
}

export interface Booking {
  showId: string;
  seats: string[];
}

export interface Ticket {
  code: string;
  movie: Movie;
  date: DateOption;
  showtime: Showtime;
  seats: string[];
  email: string;
}

const WEEKDAYS = ['Sun', 'Mán', 'Þri', 'Mið', 'Fim', 'Fös', 'Lau'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maí', 'jún', 'júl', 'ágú', 'sep', 'okt', 'nóv', 'des'];

export const dates: DateOption[] = Array.from({ length: 4 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    id: i,
    label: i === 0 ? 'Í dag' : `${WEEKDAYS[d.getDay()]} ${d.getDate()}.`,
    long: `${WEEKDAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`,
  };
});

export const movies: Movie[] = [
  { id: 'm1', title: 'Kvikmynd X', duration: '2 klst 10 mín', rating: '12 ára', genre: 'Spenna',
    description: 'Stutt lýsing á söguþræði myndarinnar. Hér kemur texti sem segir frá aðalpersónum og hvað gerist.' },
  { id: 'm2', title: 'Kvikmynd Y', duration: '1 klst 45 mín', rating: 'L', genre: 'Fjölskylda',
    description: 'Fjölskyldumynd fyrir alla aldurshópa. Lýsing á söguþræði kemur hér.' },
  { id: 'm3', title: 'Kvikmynd Z', duration: '2 klst 25 mín', rating: '16 ára', genre: 'Hrollvekja',
    description: 'Hrollvekja sem heldur áhorfendum á sætisbrúninni. Lýsing á söguþræði kemur hér.' },
];

// [tími, salur, snið]
const schedule: Record<string, [string, string, string][]> = {
  m1: [['17:00', 'Salur 1', '2D'], ['20:00', 'Salur 3', 'Lúxus'], ['22:30', 'Salur 1', '2D']],
  m2: [['16:30', 'Salur 2', '2D'], ['18:45', 'Salur 2', '2D'], ['21:00', 'Salur 4', '3D']],
  m3: [['19:30', 'Salur 4', '2D'], ['22:15', 'Salur 3', 'Lúxus']],
};

export const showtimes: Showtime[] = dates.flatMap((date) =>
  Object.entries(schedule).flatMap(([movieId, list]) =>
    list.map(([time, hall, format], i) => ({
      id: `${movieId}-${date.id}-${i}`,
      movieId,
      dateId: date.id,
      time,
      hall,
      format,
      price: format === 'Lúxus' ? 2900 : 1900,
    }))
  )
);

export const getMovie = (id: string | undefined): Movie | undefined => movies.find((m) => m.id === id);
export const getShowtime = (id: string | undefined): Showtime | undefined => showtimes.find((s) => s.id === id);
export const getShowtimes = (movieId: string, dateId: number): Showtime[] =>
  showtimes.filter((s) => s.movieId === movieId && s.dateId === dateId);

// Salur: 6 raðir (A–F) × 10 sæti
export const hallLayout: HallLayout = { rows: ['A', 'B', 'C', 'D', 'E', 'F'], seatsPerRow: 10 };

// Frátekin sæti – ákvarðað út frá id sýningar svo það sé alltaf eins
export function getTakenSeats(showtimeId: string): string[] {
  let seed = [...showtimeId].reduce((a, c) => a + c.charCodeAt(0), 0);
  const taken: string[] = [];
  for (const row of hallLayout.rows) {
    for (let n = 1; n <= hallLayout.seatsPerRow; n++) {
      seed = (seed * 9301 + 49297) % 233280;
      if (seed / 233280 < 0.22) taken.push(`${row}${n}`);
    }
  }
  return taken;
}

export const formatPrice = (n: number): string => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} kr.`;

export const bookingSteps: string[] = ['Sæti', 'Greiðsla', 'Staðfesting'];
