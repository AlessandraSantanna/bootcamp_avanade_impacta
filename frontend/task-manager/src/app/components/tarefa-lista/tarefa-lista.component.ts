import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Tarefa } from '../../models/tarefa.model';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-tarefa-lista',
  templateUrl: './tarefa-lista.component.html'
})
export class TarefaListaComponent implements OnInit {
  tarefas: Tarefa[] = [];
  loading = false;
  erro = '';
  sucesso = '';
  filtroStatus = '';

  constructor(private tarefaService: TarefaService, private router: Router) {}

  ngOnInit(): void { this.carregar(); }

  carregar(): void {
    this.loading = true;
    this.erro = '';
    this.tarefaService.getAll(this.filtroStatus || undefined).subscribe({
      next: (data) => { this.tarefas = data; this.loading = false; },
      error: () => { this.erro = 'Erro ao carregar tarefas. Verifique se a API está rodando.'; this.loading = false; }
    });
  }

  filtrar(status: string): void { this.filtroStatus = status; this.carregar(); }

  editar(id: number): void { this.router.navigate(['/tarefas/editar', id]); }

  excluir(id: number): void {
    if (!confirm('Deseja realmente excluir esta tarefa?')) return;
    this.tarefaService.delete(id).subscribe({
      next: () => { this.sucesso = 'Tarefa excluída com sucesso!'; this.carregar(); setTimeout(() => this.sucesso = '', 3000); },
      error: () => { this.erro = 'Erro ao excluir a tarefa.'; setTimeout(() => this.erro = '', 3000); }
    });
  }

  nova(): void { this.router.navigate(['/tarefas/nova']); }

  formatarData(data: string): string {
    return new Date(data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}
