import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TarefaListaComponent } from './components/tarefa-lista/tarefa-lista.component';
import { TarefaFormComponent } from './components/tarefa-form/tarefa-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'tarefas', pathMatch: 'full' },
  { path: 'tarefas', component: TarefaListaComponent },
  { path: 'tarefas/nova', component: TarefaFormComponent },
  { path: 'tarefas/editar/:id', component: TarefaFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
