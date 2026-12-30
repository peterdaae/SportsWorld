#nullable disable
using Microsoft.EntityFrameworkCore;
namespace SportsApi.Models;

public class SportsWorldContext : DbContext
{
    public SportsWorldContext(DbContextOptions<SportsWorldContext> options):base(options){}

    public DbSet<SportsApi.Models.Finance> Finances { get; set; }

    public DbSet<SportsApi.Models.Athlete> Athletes { get; set; }
}