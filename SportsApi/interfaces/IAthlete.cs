namespace SportsApi.Interfaces
{
        public interface IAthlete
    {
        int Id {get; set;}
        string Name {get; set;}
        string Gender {get; set;}
        decimal Price {get; set;}
        string? ImageUrl {get; set;}
        bool PurchaseStatus {get; set;}
    }
}