using System.ComponentModel.DataAnnotations;
namespace EcommerceApi.DTOs.Requests;

public class CreateProductRequest
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; }

    [Range(1,1000000)]
    public decimal Price { get; set; }
}