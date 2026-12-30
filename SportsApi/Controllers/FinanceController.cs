using Microsoft.AspNetCore.Mvc;
using SportsApi.Interfaces;
using SportsApi.Models;
using Microsoft.EntityFrameworkCore;

namespace SportsApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FinanceController : ControllerBase
    {
        private readonly SportsWorldContext context;

        public FinanceController(SportsWorldContext _context)
        {
            context = _context;
        }

        [HttpGet]
        public async Task<ActionResult<List<Finance>>> GetAll()
        {
            var finances = await context.Finances.ToListAsync();
            return Ok(finances);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<Finance>> GetById(int id)
        {
            var finance = await context.Finances.FindAsync(id);
            if (finance == null)
                return NotFound($"Finance with id {id} not found");
            return Ok(finance);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<Finance>> UpdateFinance(int id, [FromBody] Finance updatedFinance)
        {
            var existing = await context.Finances.FindAsync(id);
            if (existing == null)
                return BadRequest($"Finance with id {id} not found.");

            existing.MoneyLeft = updatedFinance.MoneyLeft;
            existing.NumberOfPurchases = updatedFinance.NumberOfPurchases;
            existing.MoneySpent = updatedFinance.MoneySpent;

            await context.SaveChangesAsync();

            return Ok(existing);
        }

    }
}