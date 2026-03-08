using Plus.Note.Domain.DTOs;
using Plus.Note.Domain.Entity;

namespace Plus.Note.Services;

public interface INoteService
{
    Task<List<NoteEntity>> GetAll();
    Task<bool> Delete(Guid id);
    Task<NoteEntity> Update(UpdateNoteInput input);
}