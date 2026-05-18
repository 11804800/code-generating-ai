using System.ComponentModel.DataAnnotations;
namespace EcommerceApi.DTOs.Requests;

public class UpdateProductRequest
{
    [StringLength(100)]
    public string Name { get; set; }

    [Range(1,1000000)]
    public decimal Price { get; set; }
}

// [Required]	mandatory
// [StringLength]	max/min length
// [Range]	numeric range
// [EmailAddress]	valid email
// [Phone]	valid phone
// [Url]	valid URL
// [MinLength]	minimum length
// [MaxLength]	maximum length
// [RegularExpression] regex validation