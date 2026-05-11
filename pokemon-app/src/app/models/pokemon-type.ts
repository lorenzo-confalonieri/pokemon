export interface PokemonType {
  name: string;
  url: string;
}

export interface TypeListResponse {
  count: number;
  results: PokemonType[];
}

export interface PokemonEntry {
  pokemon: {
    name: string;
    url: string;
  };
}

export interface TypeDetailResponse {
  name: string;
  pokemon: PokemonEntry[];
}