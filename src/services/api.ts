import { ApiResponse } from "@/types/characters.types";

export async function getCharacters(page: number = 1): Promise<ApiResponse> {
  const response = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
  const data = await response.json();
  return data;
}
