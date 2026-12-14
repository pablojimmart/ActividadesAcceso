import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game, GameFilters } from '../models/game';

/**
 * GameService: única pieza que conoce la URL de la API y usa HttpClient.
 * El componente solo pide datos; aquí se construyen las consultas HTTP.
 */
@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/games';

  /** GET /games -> colección completa */
  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }

  /** GET /games/:id -> un recurso */
  getGame(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`);
  }

  /** GET /games?genre=... (filtrado en el servidor) */
  getGamesByGenre(genre: string): Observable<Game[]> {
    const params = new HttpParams().set('genre', genre);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  /** GET /games?platform=... */
  getGamesByPlatform(platform: string): Observable<Game[]> {
    const params = new HttpParams().set('platform', platform);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  /** GET /games?title_like=texto (búsqueda parcial por título) */
  searchGames(text: string): Observable<Game[]> {
    const params = new HttpParams().set('title_like', text);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  /** GET /games?q=texto (búsqueda global en todos los campos) */
  searchGlobal(text: string): Observable<Game[]> {
    const params = new HttpParams().set('q', text);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  /** GET /games?price_gte=min&price_lte=max */
  getGamesByPrice(min?: number, max?: number): Observable<Game[]> {
    let params = new HttpParams();
    if (min != null) params = params.set('price_gte', min);
    if (max != null) params = params.set('price_lte', max);
    return this.http.get<Game[]>(this.apiUrl, { params });
  }

  /** GET /games?_page=2&_limit=5 con respuesta completa (cabeceras incluidas) */
  getGamesPage(page: number, limit: number): Observable<HttpResponse<Game[]>> {
    const params = new HttpParams().set('_page', page).set('_limit', limit);
    return this.http.get<Game[]>(this.apiUrl, { params, observe: 'response' });
  }

  /**
   * Método integrado: filtros + búsqueda + rango + paginación.
   * Ej.: GET /games?genre=RPG&platform=PC&_page=1&_limit=5
   */
  getGamesFiltered(
    page: number,
    limit: number,
    filters: GameFilters
  ): Observable<HttpResponse<Game[]>> {
    let params = new HttpParams().set('_page', page).set('_limit', limit);

    if (filters.genre) params = params.set('genre', filters.genre);
    if (filters.platform) params = params.set('platform', filters.platform);
    if (filters.title.trim()) params = params.set('title_like', filters.title.trim());
    if (filters.q.trim()) params = params.set('q', filters.q.trim());
    if (filters.minPrice !== '') params = params.set('price_gte', filters.minPrice);
    if (filters.maxPrice !== '') params = params.set('price_lte', filters.maxPrice);

    return this.http.get<Game[]>(this.apiUrl, { params, observe: 'response' });
  }
}
