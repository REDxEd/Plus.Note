using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Plus.Note.Domain.DTOs;
using Plus.Note.Domain.Entity;
using Plus.Note.Infrastructure.EntityFramework;
using Plus.Note.Services;

namespace Plus.Note.Controllers;

[Route("plus/note")]
public class NoteController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly INoteService _service;
    
    public NoteController(AppDbContext context, INoteService service)
    {
        _context = context;
        _service = service; 
    }

    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        var notes = await _service.GetAll();
        return Ok(notes);
    }

    [HttpPost("create")]
    public async Task<ActionResult> Create([FromBody] CreateNoteInput input)
    {
        if (string.IsNullOrWhiteSpace(input.Descricao))
            return BadRequest();
        
        var note = new NoteEntity(input);
        _context.Notes.Add(note);
        await _context.SaveChangesAsync();
        return Ok(note);
    }

    [HttpPut("update")]
    public async Task<ActionResult> Update([FromBody] UpdateNoteInput input)
    {
        if (string.IsNullOrWhiteSpace(input.Descricao))
            return BadRequest();

        var updateNote = await _service.Update(input);
        return  Ok(updateNote);
    }
    

    [HttpDelete("delete/{id}")]
    public async Task<ActionResult> Delete([FromRoute] Guid id)
    {
        await  _service.Delete(id);
        return Ok();
    }
}