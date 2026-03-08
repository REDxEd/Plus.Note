
using Microsoft.EntityFrameworkCore;
using Plus.Note.Domain.Entity;

namespace Plus.Note.Infrastructure.EntityFramework;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions options) : base(options)
    {
    }
    
    public DbSet<NoteEntity>  Notes { get; set; }
}