import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-tarefa-form',
  templateUrl: './tarefa-form.component.html'
})
export class TarefaFormComponent implements OnInit {
  form!: FormGroup;
  modoEdicao = false;
  tarefaId?: number;
  loading = false;
  salvando = false;
  erro = '';
  sucesso = '';

  constructor(
    private fb: FormBuilder,
    private tarefaService: TarefaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.maxLength(200)]],
      descricao: ['', [Validators.maxLength(1000)]],
      status: ['Pendente', [Validators.required]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.modoEdicao = true; this.tarefaId = +id; this.carregarTarefa(this.tarefaId); }
  }

  carregarTarefa(id: number): void {
    this.loading = true;
    this.tarefaService.getById(id).subscribe({
      next: (tarefa) => { this.form.patchValue(tarefa); this.loading = false; },
      error: () => { this.erro = 'Erro ao carregar tarefa.'; this.loading = false; }
    });
  }

  salvar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.salvando = true;
    this.erro = '';
    const dados = this.form.value;

    const obs = this.modoEdicao && this.tarefaId
      ? this.tarefaService.update(this.tarefaId, dados)
      : this.tarefaService.create(dados);

    obs.subscribe({
      next: () => {
        this.sucesso = this.modoEdicao ? 'Tarefa atualizada com sucesso!' : 'Tarefa criada com sucesso!';
        this.salvando = false;
        setTimeout(() => this.router.navigate(['/tarefas']), 1500);
      },
      error: () => { this.erro = 'Erro ao salvar tarefa.'; this.salvando = false; }
    });
  }

  cancelar(): void { this.router.navigate(['/tarefas']); }

  get titulo() { return this.form.get('titulo'); }
  get descricao() { return this.form.get('descricao'); }
  get status() { return this.form.get('status'); }
}
