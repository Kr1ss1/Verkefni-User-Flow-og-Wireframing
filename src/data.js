// Gervigögn fyrir wireframe-ið – í raunverulegu verkefni kæmu þau úr API.

const WEEKDAYS = ['Sun', 'Mán', 'Þri', 'Mið', 'Fim', 'Fös', 'Lau'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maí', 'jún', 'júl', 'ágú', 'sep', 'okt', 'nóv', 'des'];

export const dates = Array.from({ length: 4 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    id: i,
    label: i === 0 ? 'Í dag' : `${WEEKDAYS[d.getDay()]} ${d.getDate()}.`,
    long: `${WEEKDAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`,
  };
});

export const movies = [
  { id: 'm1', title: 'Kvikmynd X', duration: '2 klst 10 mín', rating: '12 ára', genre: 'Spenna',
    description: 'Stutt lýsing á söguþræði myndarinnar. Hér kemur texti sem segir frá aðalpersónum og hvað gerist.' },
  { id: 'm2', title: 'Kvikmynd Y', duration: '1 klst 45 mín', rating: 'L', genre: 'Fjölskylda',
    description: 'Fjölskyldumynd fyrir alla aldurshópa. Lýsing á söguþræði kemur hér.' },
  { id: 'm3', title: 'Kvikmynd Z', duration: '2 klst 25 mín', rating: '16 ára', genre: 'Hrollvekja',
    description: 'Hrollvekja sem heldur áhorfendum á sætisbrúninni. Lýsing á söguþræði kemur hér.' },
];

const schedule = {
  m1: [['17:00', 'Salur 1', '2D'], ['20:00', 'Salur 3', 'Lúxus'], ['22:30', 'Salur 1', '2D']],
  m2: [['16:30', 'Salur 2', '2D'], ['18:45', 'Salur 2', '2D'], ['21:00', 'Salur 4', '3D']],
  m3: [['19:30', 'Salur 4', '2D'], ['22:15', 'Salur 3', 'Lúxus']],
};

export const showtimes = dates.flatMap((date) =>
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

export const getMovie = (id) => movies.find((m) => m.id === id);
export const getShowtime = (id) => showtimes.find((s) => s.id === id);
export const getShowtimes = (movieId, dateId) =>
  showtimes.filter((s) => s.movieId === movieId && s.dateId === dateId);

// Salur: 6 raðir (A–F) × 10 sæti
export const hallLayout = { rows: ['A', 'B', 'C', 'D', 'E', 'F'], seatsPerRow: 10 };

// Frátekin sæti – ákvarðað út frá id sýningar svo það sé alltaf eins
export function getTakenSeats(showtimeId) {
  let seed = [...showtimeId].reduce((a, c) => a + c.charCodeAt(0), 0);
  const taken = [];
  for (const row of hallLayout.rows) {
    for (let n = 1; n <= hallLayout.seatsPerRow; n++) {
      seed = (seed * 9301 + 49297) % 233280;
      if (seed / 233280 < 0.22) taken.push(`${row}${n}`);
    }
  }
  return taken;
}

export const formatPrice = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} kr.`;

export const bookingSteps = ['Sæti', 'Greiðsla', 'Staðfesting'];
