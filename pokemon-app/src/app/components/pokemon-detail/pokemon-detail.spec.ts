import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail implements OnInit {
  pokemon: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService
  ) {}

  ngOnInit(): void {
    const name = this.route.snapshot.paramMap.get('name') || '';
    this.pokemonService.getPokemon(name).subscribe({
      next: (data: any) => { this.pokemon = data; },
      error: (err: any) => console.error('Errore:', err)
    });
  }

  goBack(): void {
    this.router.navigate(['/types']);
  }
}