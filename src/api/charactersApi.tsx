import { User } from "../types/genericTypes";

const BASE_URL = "https://rickandmortyapi.com/api/character";

export async function fetchCharacters(
  page: number,
  search?: string
): Promise<{ results: User[]; pages: number }> {
  const url = `${BASE_URL}?page=${page}${search ? `&name=${search}` : ""}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch characters");
  }

  const data = await res.json();

  return {
    results: data.results || [],
    pages: data.info.pages,
  };
}