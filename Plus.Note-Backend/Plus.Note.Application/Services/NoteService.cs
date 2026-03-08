// using Microsoft.EntityFrameworkCore;
// using PlusNote.Domain.Entity;
// using PlusNote.Infrastructure.EntityFramework;

using Microsoft.EntityFrameworkCore;
using Plus.Note.Domain.DTOs;
using Plus.Note.Domain.Entity;
using Plus.Note.Infrastructure.EntityFramework;
using Plus.Note.Services;

namespace PlusNote.Application.Services;

public class NoteService : INoteService
{
    private readonly AppDbContext _context;
    public NoteService(AppDbContext context)
    {
        _context = context; //DI
    }

    public async Task<List<NoteEntity>> GetAll()
    {
        var notes = await _context.Notes.AsNoTracking().ToListAsync();
        return notes;
    }

    public async Task<bool> Delete(Guid id)
    {
        var note = await _context.Notes.FirstOrDefaultAsync(note => note.Id == id);
        // if (note == null)
        //     return NotFound();

        _context.Notes.Remove(note);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<NoteEntity> Update(UpdateNoteInput input)
    {
        var note = await _context.Notes.FirstAsync(note => note.Id == input.Id);
        note.Descricao = input.Descricao;
        
        await _context.SaveChangesAsync();
        return note;
    }
}