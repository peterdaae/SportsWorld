using SportsApi.Interfaces;
using System.ComponentModel.DataAnnotations;

namespace SportsApi.Models;

public class Athlete : IAthlete
{
    [Key]
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;
    public string Gender { get; set; }
    public decimal Price { get; set; }

    private string _imageUrl = string.Empty;
    public string? ImageUrl
    {
        get
        {
            return _imageUrl;
        }

        set
        {
            if (!string.IsNullOrEmpty(value))
            {
                _imageUrl = value;
            }
            else
            {
                Console.WriteLine("Image URL not provided, using default placeholder.");
                _imageUrl = "defaultFootBall.jpeg"; 
            }
        }
    }
    public bool PurchaseStatus { get; set; }

    public Athlete(int id, string name, string gender, decimal price, bool purchaseStatus, string? imageUrl = null)
    {
        Id = id;
        Name = name;
        Gender = gender;
        Price = price;
        ImageUrl = imageUrl;
        PurchaseStatus = purchaseStatus;
    }
}