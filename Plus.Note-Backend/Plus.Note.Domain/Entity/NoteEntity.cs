using Plus.Note.Domain.DTOs;

namespace Plus.Note.Domain.Entity;

public class NoteEntity
{
    protected NoteEntity(){}
    
    public NoteEntity(CreateNoteInput input)
    {
        Descricao = input.Descricao;
        DataCriacao = DateTime.UtcNow;
    }
    public Guid Id {get;set;}
    public string Descricao { get; set; }
    public DateTime DataCriacao { get; set; }
}