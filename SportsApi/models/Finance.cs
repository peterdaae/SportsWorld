using SportsApi.Interfaces;
using System.ComponentModel.DataAnnotations;

namespace SportsApi.Models;

//model klassen for dette dette
public class Finance : IFinance
{
    [Key]
    public int Id { get; set; }
    public decimal MoneyLeft { get; set; }
    public int NumberOfPurchases { get; set; }
    public decimal MoneySpent { get; set; }
}
