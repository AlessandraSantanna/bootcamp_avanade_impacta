using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs;
using TaskManager.API.Models;

namespace TaskManager.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TarefasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TarefasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/tarefas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TarefaResponseDto>>> GetAll([FromQuery] string? status)
        {
            var query = _context.Tarefas.AsQueryable();

            if (!string.IsNullOrEmpty(status))
                query = query.Where(t => t.Status == status);

            var tarefas = await query
                .OrderByDescending(t => t.DataCriacao)
                .Select(t => new TarefaResponseDto
                {
                    Id = t.Id,
                    Titulo = t.Titulo,
                    Descricao = t.Descricao,
                    Status = t.Status,
                    DataCriacao = t.DataCriacao
                })
                .ToListAsync();

            return Ok(tarefas);
        }

        // GET: api/tarefas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TarefaResponseDto>> GetById(int id)
        {
            var tarefa = await _context.Tarefas.FindAsync(id);

            if (tarefa == null)
                return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

            return Ok(new TarefaResponseDto
            {
                Id = tarefa.Id,
                Titulo = tarefa.Titulo,
                Descricao = tarefa.Descricao,
                Status = tarefa.Status,
                DataCriacao = tarefa.DataCriacao
            });
        }

        // POST: api/tarefas
        [HttpPost]
        public async Task<ActionResult<TarefaResponseDto>> Create([FromBody] TarefaCreateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var statusValidos = new[] { "Pendente", "Concluída" };
            if (!statusValidos.Contains(dto.Status))
                return BadRequest(new { message = "Status inválido. Use 'Pendente' ou 'Concluída'." });

            var tarefa = new Tarefa
            {
                Titulo = dto.Titulo,
                Descricao = dto.Descricao,
                Status = dto.Status,
                DataCriacao = DateTime.UtcNow
            };

            _context.Tarefas.Add(tarefa);
            await _context.SaveChangesAsync();

            var response = new TarefaResponseDto
            {
                Id = tarefa.Id,
                Titulo = tarefa.Titulo,
                Descricao = tarefa.Descricao,
                Status = tarefa.Status,
                DataCriacao = tarefa.DataCriacao
            };

            return CreatedAtAction(nameof(GetById), new { id = tarefa.Id }, response);
        }

        // PUT: api/tarefas/5
        [HttpPut("{id}")]
        public async Task<ActionResult<TarefaResponseDto>> Update(int id, [FromBody] TarefaUpdateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var tarefa = await _context.Tarefas.FindAsync(id);

            if (tarefa == null)
                return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

            var statusValidos = new[] { "Pendente", "Concluída" };
            if (!statusValidos.Contains(dto.Status))
                return BadRequest(new { message = "Status inválido. Use 'Pendente' ou 'Concluída'." });

            tarefa.Titulo = dto.Titulo;
            tarefa.Descricao = dto.Descricao;
            tarefa.Status = dto.Status;

            await _context.SaveChangesAsync();

            return Ok(new TarefaResponseDto
            {
                Id = tarefa.Id,
                Titulo = tarefa.Titulo,
                Descricao = tarefa.Descricao,
                Status = tarefa.Status,
                DataCriacao = tarefa.DataCriacao
            });
        }

        // DELETE: api/tarefas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var tarefa = await _context.Tarefas.FindAsync(id);

            if (tarefa == null)
                return NotFound(new { message = $"Tarefa com ID {id} não encontrada." });

            _context.Tarefas.Remove(tarefa);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
