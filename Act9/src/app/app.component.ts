import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Game, GameFilters } from './models/game';
import { GameService } from './services/game.service';

/**
 * AppComponent: recoge eventos de la interfaz y mantiene el estado de la vista.
 * No usa HttpClient: todas las consultas pasan por GameService.
 */
@Component({
  selector: 'app-root',
  imports: [CurrencyPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private gameService = inject(GameService);

  readonly genres = ['Action', 'Adventure', 'Platform', 'RPG', 'Racing', 'Simulation', 'Sports', 'Strategy'];
  readonly platforms = ['PC', 'PlayStation', 'Xbox', 'Switch'];

  // Listado
  games: Game[] = [];

  // Estado de filtros (los aplica JSON Server, nunca this.games.filter)
  selectedGenre = '';
  selectedPlatform = '';
  searchTitle = '';
  searchQ = '';
  minPrice = '';
  maxPrice = '';

  // Paginación
  currentPage = 1;
  pageSize = 5;
  totalItems = 0;
  totalPages = 0;

  // Consulta por id
  selectedGame: Game | null = null;
  idError = '';

  // Error general (p. ej. JSON Server apagado)
  loadError = '';

  ngOnInit(): void {
    this.loadGames();
  }

  /** Carga centralizada: filtros + paginación + X-Total-Count */
  loadGames(): void {
    const filters: GameFilters = {
      genre: this.selectedGenre,
      platform: this.selectedPlatform,
      title: this.searchTitle,
      q: this.searchQ,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice
    };

    this.gameService
      .getGamesFiltered(this.currentPage, this.pageSize, filters)
      .subscribe({
        next: response => {
          this.loadError = '';
          this.games = response.body ?? [];
          this.totalItems = Number(response.headers.get('X-Total-Count') ?? 0);
          this.totalPages = Math.ceil(this.totalItems / this.pageSize);
        },
        error: () => {
          this.games = [];
          this.totalItems = 0;
          this.totalPages = 0;
          this.loadError = 'No se pudo contactar con JSON Server. ¿Has ejecutado "npm run api"?';
        }
      });
  }

  // ---------- Consulta por id: GET /games/:id ----------
  findById(value: string): void {
    this.selectedGame = null;
    this.idError = '';
    const id = Number(value);
    if (!value.trim() || !Number.isInteger(id) || id <= 0) {
      this.idError = 'Introduce un id entero positivo.';
      return;
    }
    this.gameService.getGame(id).subscribe({
      next: game => (this.selectedGame = game),
      error: () => (this.idError = `No existe ningún videojuego con id ${id}.`)
    });
  }

  // ---------- Filtros por <select> (change) ----------
  onGenreChange(genre: string): void {
    this.selectedGenre = genre;
    this.currentPage = 1;
    this.loadGames();
  }

  onPlatformChange(platform: string): void {
    this.selectedPlatform = platform;
    this.currentPage = 1;
    this.loadGames();
  }

  // ---------- Búsquedas ----------
  onSearchTitle(text: string): void {
    this.searchTitle = text;
    this.currentPage = 1;
    this.loadGames();
  }

  onSearchGlobal(text: string): void {
    this.searchQ = text;
    this.currentPage = 1;
    this.loadGames();
  }

  // ---------- Rango de precios ----------
  onPriceFilter(min: string, max: string): void {
    this.minPrice = min.trim();
    this.maxPrice = max.trim();
    this.currentPage = 1;
    this.loadGames();
  }

  resetFilters(): void {
    this.selectedGenre = '';
    this.selectedPlatform = '';
    this.searchTitle = '';
    this.searchQ = '';
    this.minPrice = '';
    this.maxPrice = '';
    this.currentPage = 1;
    this.loadGames();
  }

  // ---------- Paginación ----------
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadGames();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadGames();
    }
  }
}
