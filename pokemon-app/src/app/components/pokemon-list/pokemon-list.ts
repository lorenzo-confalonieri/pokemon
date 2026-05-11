import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonList implements OnInit {
  tipo: string = '';
  lista: any[] = [];

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.tipo = this.route.snapshot.paramMap.get('typeName') || '';
    this.http.get<any>(`https://pokeapi.co/api/v2/type/${this.tipo}`).subscribe({
      next: (data: any) => {
        this.lista = [...data.pokemon.slice(0, 20)];
        this.cdr.detectChanges();
        console.log('lista:', this.lista);
      },
      error: (err) => console.error('ERRORE:', err)
    });
  }

  vai(nome: string) { this.router.navigate(['/pokemon', nome]); }
  torna() { this.router.navigate(['/types']); }
}
