import { IdEntity, SimpleLocation } from ".";

const enum CharacterStatus {
  Alive = "Alive",
  Dead = "Dead",
  Unknown = "unknown",
}

const enum CharacterGender {
  Male = "Male",
  Female = "Female",
  Genderless = "Genderless",
  Unknown = "unknown",
}

interface Character extends IdEntity {
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  location: SimpleLocation;
  origin: SimpleLocation;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export type { Character, CharacterStatus, CharacterGender };