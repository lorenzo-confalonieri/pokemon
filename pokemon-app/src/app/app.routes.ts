import { Routes } from '@angular/router';
import { TypeList } from './components/type-list/type-list';
import { PokemonList } from './components/pokemon-list/pokemon-list';
import { PokemonDetail } from './components/pokemon-detail/pokemon-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'types', pathMatch: 'full' },
  { path: 'types', component: TypeList },
  { path: 'types/:typeName', component: PokemonList },
  { path: 'pokemon/:name', component: PokemonDetail }
];
