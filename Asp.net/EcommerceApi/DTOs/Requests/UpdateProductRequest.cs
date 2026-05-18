using System.ComponentModel.DataAnnotations;
namespace EcommerceApi.DTOs.Requests;

public class UpdateProductRequest
{
    public string Name { get; set; }

    public decimal Price { get; set; }
}

// [Required]	mandatory
// [StringLength]	max/min length
// [Range]	numeric range
// [EmailAddress]	valid email
// [Phone]	valid phone
// [Url]	valid URL
// [MinLength(8)]	minimum length
// [MaxLength(8)]	maximum length
// [RegularExpression] regex validation