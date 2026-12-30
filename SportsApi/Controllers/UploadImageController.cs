using Microsoft.AspNetCore.Mvc;
namespace SportsApi.Controllers;
[ApiController]
[Route("api/[controller]")]

public class UploadImageController : ControllerBase
{
    private static readonly string[] AllowedExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
    private const long MaxFileSize = 5 * 1024 * 1024;

    private readonly IWebHostEnvironment hosting;
    public UploadImageController(IWebHostEnvironment _hosting)
    {
        hosting = _hosting;
    }
    [HttpPost]
    public IActionResult SaveImage(IFormFile file)
    {
        if (file == null || file.Length == 0)
        {
            return BadRequest("No file uploaded.");
        }
        if (file.Length > MaxFileSize)
        {
            return BadRequest("File is too large (max 5 MB).");
        }

        // Path.GetFileName strips any folder parts, so a name like "../../Program.cs"
        // can't write outside wwwroot/images
        string fileName = Path.GetFileName(file.FileName);
        if (!AllowedExtensions.Contains(Path.GetExtension(fileName).ToLowerInvariant()))
        {
            return BadRequest("Only image files are allowed.");
        }

        string imagesPath = Path.Combine(hosting.WebRootPath, "images");
        Directory.CreateDirectory(imagesPath);
        string absolutePath = Path.Combine(imagesPath, fileName);

        using(var fileStream = new FileStream(absolutePath, FileMode.Create))
        {
            file.CopyTo(fileStream);
        }
        return Ok(new { FileName = fileName });
    }
}