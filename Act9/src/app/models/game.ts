export interface Game {
  id: number;
  title: string;
  genre: string;
  platform: string;
  price: number;
}

/** Criterios de consulta que el componente entrega al servicio. */
export interface GameFilters {
  genre: string;
  platform: string;
  title: string;      // búsqueda parcial -> title_like
  q: string;          // búsqueda global  -> q
  minPrice: string;   // price_gte
  maxPrice: string;   // price_lte
}
