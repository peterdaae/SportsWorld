using Microsoft.AspNetCore.Mvc;
using SportsApi.Interfaces;
using SportsApi.Models;
using Microsoft.EntityFrameworkCore;

namespace SportsApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AthleteController : ControllerBase
    {
        private readonly SportsWorldContext context;

        public AthleteController(SportsWorldContext _context)
        {
            context = _context;
        }

        [HttpGet]
        public async Task<ActionResult<List<Athlete>>> GetAll()
        {
            var athletes = await context.Athletes.ToListAsync();
            return Ok(athletes);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<Athlete>> GetById(int id)
        {
            var athlete = await context.Athletes.FindAsync(id);
            if (athlete == null)
                return NotFound($"Athlete with id {id} not found");
            return Ok(athlete);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteAthlete(int id)
        {
            var athlete = await context.Athletes.FindAsync(id);
            if (athlete == null)
                return NotFound($"Athlete with id {id} not found");

            context.Athletes.Remove(athlete);
            await context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult<Athlete>> AddAthlete([FromBody] Athlete athlete)
        {
            if (athlete == null)
                return BadRequest("Athletes can not be null");

            context.Athletes.Add(athlete);
            await context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = athlete.Id }, athlete);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<Athlete>> UpdateAthlete(int id, [FromBody] Athlete updatedAthlete)
        {
            var existing = await context.Athletes.FindAsync(id);
            if (existing == null)
                return BadRequest($"Athlete with id {id} not found.");
            
            existing.Name = updatedAthlete.Name;
            existing.Gender = updatedAthlete.Gender;
            existing.Price = updatedAthlete.Price;
            existing.ImageUrl = updatedAthlete.ImageUrl;
            existing.PurchaseStatus = updatedAthlete.PurchaseStatus;

            await context.SaveChangesAsync();

            return Ok(existing);
        }
    }
}