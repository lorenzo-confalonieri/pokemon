import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-type-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './type-list.html',
  styleUrl: './type-list.css'
})
export class TypeList implements OnInit {
  types: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.http.get<any>('https://pokeapi.co/api/v2/type?limit=3').subscribe({
      next: (data: any) => {
        this.types = [...data.results];
        this.cdr.detectChanges();
        console.log('types:', this.types);
      },
      error: (err) => console.error('ERRORE:', err)
    });
  }

  vai(nome: string) { this.router.navigate(['/types', nome]); }
}
