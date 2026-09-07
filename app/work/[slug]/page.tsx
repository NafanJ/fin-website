import { notFound } from "next/navigation";
import { films, getFilmBySlug } from "@/lib/films";
import FilmDetail from "@/components/FilmDetail";
import type { Metadata } from "next";

export function generateStaticParams() {
  return films.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const film = getFilmBySlug(slug);
  if (!film) return {};
  return {
    title: `${film.title} — Finola Couling`,
    description: film.description,
  };
}

export default async function FilmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const film = getFilmBySlug(slug);
  if (!film) notFound();
  return <FilmDetail film={film} />;
}
