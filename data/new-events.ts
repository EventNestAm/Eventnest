// data/new-events.ts
//
// Add an entry here whenever you want EventNest to email your guest list
// about a new event. This file is read by the scheduled job in
// server/api/events/announce.get.ts, so the announcement email goes out
// automatically on a timer - it no longer depends on someone visiting
// the site first.
//
// Once an event has been announced, it's safe to leave it in this list
// forever: the job checks the Google Sheet before sending, so an event
// that's already been announced is simply skipped (no duplicate emails).
// You can also just delete an entry once you've confirmed it went out,
// if you'd rather keep this file short.
//
// Title/date/location here should match what you put in useEvents.ts -
// this list only exists to trigger + word the email (always in Armenian,
// since the announcement email itself is Armenian-only).

export interface NewEventAnnouncement {
  id: string | number
  title: string
  date: string // YYYY-MM-DD
  location: string
  slug: string
}

export const newEvents: NewEventAnnouncement[] = [
  {
    id: 56,
    title: "Հարի Փոթեր Քվիզ #1",
    date: "2026-09-03",
    location: "The Kond House - 46 Leo Street",
    slug: "harry-potter-quiz-1",
  },
  {
    id: 57,
    title: "<MUSICIAL_TITLE + QUIZ_TITLE> #4", // use the actual Armenian string, not the t() key
    date: "2026-09-10",
    location: "Shamrock Yvn - Ghazar Parpetsi 26",
    slug: "music-quiz-5",
  },
  {
    id: 58,
    title: "Game of Thrones Վիկտորինա #2",
    date: "2026-09-12",
    location: "Shamrock Yvn - Ghazar Parpetsi 26",
    slug: "game-of-thrones-2",
  },
  {
    id: 59,
    title: "<MOVIE_QUIZ_TITLE> #1",
    date: "2026-09-14",
    location: "Shamrock Yvn - Ghazar Parpetsi 26",
    slug: "movie-quiz-russian-1",
  },
  {
    id: 60,
    title: `Կարգին Սերիալ Քվիզ`,
    date: "2026-09-26",
    location: "The Kond House - 46 Leo Street",
    slug: "kargin-serial-quiz-6",
  },
  {
    id: 61,
    title: `Karaoke Battle`,
    date: "2026-09-25",
    location: "The Kond House - 46 Leo Street",
    slug: "karaoke-battle-7",
  },
  {
    id: 63,
    title: `Մեմ Քվիզ`,
    date: "2026-10-03",
    location: "The Kond House - 46 Leo Street",
    slug: "meme-quiz-2",
  },
  {
    id: 64,
    title: `Ֆուլ Հաուս Քվիզ`,
    date: "2026-10-10",
    location: "The Kond House - 46 Leo Street",
    slug: "full-house-quiz",
  },
  {
    id: 65,
    title: `Ֆուլ Հաուս Քվիզ Vol2`,
    date: "2026-10-17",
    location: "The Kond House - 46 Leo Street",
    slug: "full-house-quiz-2",
  },
  {
    id: 65,
    title: `Ֆուլ Հաուս Քվիզ Vol3`,
    date: "2026-10-24",
    location: "The Kond House - 46 Leo Street",
    slug: "full-house-quiz-3",
  },
  {
    id: 66,
    title: `Կարգին հաղորդման Քվիզ`,
    date: "2026-11-07",
    location: "The Kond House - 46 Leo Street",
    slug: "kargin-haxordman-quiz-20",
  },
  {
    id: 67,
    title: `Փորձիր չծիծաղել`,
    date: "2026-11-14",
    location: "The Kond House - 46 Leo Street",
    slug: "try-not-to-laugh",
  },
  {
    id: 68,
    title: `Հարրի Փոթեր քվիզ`,
    date: "2026-11-21",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "harry-potter-quiz-2",
  },
  {
    id: 69,
    title: `Կարգին հաղորդման և Սերիալի Քվիզ`,
    date: "2026-11-26",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "kargin-haxordman-quiz-21",
  },
  {
    id: 70,
    title: `Կարգին հաղորդման Քվիզ`,
    date: "2026-12-04",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "kargin-haxordman-quiz-22",
  },
  {
    id: 71,
    title: `Կարգին Սերիալ Քվիզ`,
    date: "2026-12-03",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "kargin-serial-quiz-7",
  },
  {
    id: 72,
    title: `Կարգին հաղորդման Քվիզ`,
    date: "2026-12-10",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "kargin-haxordman-quiz-23",
  },
  {
    id: 73,
    title: `Երաժշտական Քվիզ`,
    date: "2026-12-19",
    location: "Loft - Մոսկովյան 3Ա",
    slug: "music-quiz-6",
  },
  {
    id: 74,
    title: `Տանը մենակ Ֆիլմի դիտում և քվիզ`,
    date: "2026-12-24",
    location: "Dahook - Մոսկովյան 31",
    slug: "home-alone",
  },
]