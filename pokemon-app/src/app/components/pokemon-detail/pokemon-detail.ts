import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.css'
})
export class PokemonDetail implements OnInit {
  pokemon: any = null;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const nome = this.route.snapshot.paramMap.get('name') || '';
    this.http.get<any>(`https://pokeapi.co/api/v2/pokemon/${nome}`).subscribe({
      next: (data: any) => {
        this.pokemon = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('ERRORE:', err)
    });
  }

  torna() { this.router.navigate(['/types']); }
}
