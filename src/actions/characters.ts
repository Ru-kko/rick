"use server";
import { Character, CharacterStatus, Page } from "@app/types";

const BASE_URL = "https://rickandmortyapi.com/api";

export interface FilterOptions {
  page?: `${number}`;
  name?: string;
  status?: CharacterStatus;
  species?: string;
  type?: string;
}

export const fetchCharacters = async (filters?: FilterOptions): Promise<Page<Character>> => {
  const query = { page: "1", ...filters };
  const queryParams = new URLSearchParams(query as Record<string, string>);

  const response = await fetch(`${BASE_URL}/character/?${queryParams.toString()}`);
  
  const data = await response.json();
  return data;
}

export const fetchCharacterById = async (id: number): Promise<Character> => {
  const response = await fetch(`${BASE_URL}/character/${id}`);

  if (!response.ok) {
    throw new Error(`Error fetching character with ID ${id}: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}