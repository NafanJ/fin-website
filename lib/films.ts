export type Film = {
  slug: string;
  title: string;
  year: string;
  role: string;
  genre: string;
  description: string;
  longDescription: string;
  director: string;
  producer?: string;
  releaseDate: string;
  runtime?: string;
  distributor?: string;
  streaming: string;
  festivals: string[];
  awards?: string[];
  poster: string;
  gradient: string;
  accentColor: string;
  trailerUrl: string | null;
};

export const films: Film[] = [
  {
    slug: "maestra",
    title: "Maestra",
    year: "2023",
    role: "Editor",
    genre: "Documentary",
    description:
      "Five women compete to lead Europe's most prestigious orchestras. A film about ambition, artistry and the fight to be heard.",
    longDescription:
      "Maestra follows five women as they navigate the intensely competitive — and historically male-dominated — world of orchestral conducting. Over the course of a single year, the film tracks their journey through auditions, rehearsals, and performances at some of Europe's most storied concert halls. With unflinching intimacy, it captures the extraordinary talent, fierce determination, and quiet sacrifice required to claim a podium that was never meant for them. A portrait of ambition in its purest form — and of the systemic barriers that remain.",
    director: "Maggie Contreras",
    releaseDate: "January 2023",
    runtime: "90 min",
    streaming: "MUBI",
    festivals: ["Sundance", "SXSW"],
    awards: ["Sundance World Cinema Documentary — Special Jury Award"],
    poster: "/images/maestra.jpg",
    gradient: "linear-gradient(160deg, #8B1A1A 0%, #1a0a0a 60%)",
    accentColor: "#c4893a",
    trailerUrl: "https://youtu.be/kVhz1EA1lhU?si=K4uGzw9IlwVpziPk",
  },
  {
    slug: "deep-rising",
    title: "Deep Rising",
    year: "2023",
    role: "Additional Editor / Assistant Editor",
    genre: "Documentary",
    description:
      "Narrated by Jason Momoa. An investigation into deep sea mining and the world we are about to destroy before we know it exists.",
    longDescription:
      "Narrated by Jason Momoa, Deep Rising descends into one of Earth's last great frontiers: the deep ocean. As demand for the metals and minerals that power our green energy transition intensifies, corporations and nations are racing to mine the ocean floor — a world of extraordinary biodiversity we have barely begun to understand. The film weaves together marine biologists, Indigenous leaders, environmental lawyers, and industry insiders to reveal a story of ecological risk, corporate ambition, and the urgent question of who owns the deep. Equal parts visual wonder and investigative journalism, it is a film that reframes what we stand to lose.",
    director: "Matthieu Rytz",
    producer: "Arcadia Content",
    releaseDate: "January 2023",
    runtime: "96 min",
    streaming: "Discovery+",
    festivals: ["Sundance", "SXSW Sydney", "Guadalajara IFF"],
    poster: "/images/deep-rising.jpg",
    gradient: "linear-gradient(160deg, #0D2137 0%, #04111e 60%)",
    accentColor: "#3a9a8a",
    trailerUrl: "https://youtu.be/sFVBqg41jms?si=Za4UG9oykXKNoQaX",
  },
  {
    slug: "kenny-loggins-conviction-of-the-heart",
    title: "Kenny Loggins: Conviction of the Heart",
    year: "2026",
    role: "Editor",
    genre: "Documentary",
    description:
      "A portrait of the artist whose music has soundtracked five decades, and the conviction behind every note.",
    longDescription:
      "Kenny Loggins: Conviction of the Heart is a deeply personal portrait of one of America's most beloved singer-songwriters. From 'Footloose' to 'Danger Zone', from 'Return to Pooh Corner' to the environmental anthem that gives this film its name, Loggins's music has woven itself into the fabric of American life across five decades. Directed by Dori Bernstein, the film moves between rare archival footage, candid present-day conversations, and intimate performances to reveal the artist behind the hits — a man driven not by fame but by an abiding belief in the power of music to heal and transform. A celebration of craft, integrity, and a life lived in service of the song.",
    director: "Dori Bernstein",
    releaseDate: "2026",
    streaming: "Paramount+",
    festivals: ["Hot Docs, Toronto"],
    poster: "/images/kenny-loggins.webp",
    gradient: "linear-gradient(160deg, #5C2E0A 0%, #1a0d04 60%)",
    accentColor: "#d4823a",
    trailerUrl: "https://www.youtube.com/watch?v=dOW4j6mtoGA",
  },
];

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}
