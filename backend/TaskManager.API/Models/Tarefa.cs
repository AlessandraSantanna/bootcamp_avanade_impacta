using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models
{
    public class Tarefa
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Titulo { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        public string Status { get; set; } = "Pendente";

        public DateTime DataCriacao { get; set; } = DateTime.UtcNow;
    }
}
