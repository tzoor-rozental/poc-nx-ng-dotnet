using Inventory.Contracts;
using Microsoft.AspNetCore.Mvc;

namespace Catalog.Controllers;

public record ProductDto(string Id, string Name, decimal Price, int Quantity);

[ApiController]
[Route("api/[controller]")]
public class ProductsController(InventoryService.InventoryServiceClient inventory) : ControllerBase
{
    private static readonly (string Id, string Name, decimal Price)[] Products =
    [
        ("p1", "Mechanical Keyboard", 149.99m),
        ("p2", "Wireless Mouse",       49.99m),
        ("p3", "USB-C Hub",            39.99m),
        ("p4", "Monitor Stand",        29.99m),
        ("p5", "Webcam HD",            79.99m),
    ];

    [HttpGet]
    public async Task<IEnumerable<ProductDto>> GetProducts()
    {
        var ids = Products.Select(p => p.Id);

        var stockResponse = await inventory.GetStockLevelsAsync(
            new GetStockLevelsRequest { ProductIds = { ids } });

        var stockById = stockResponse.Levels
            .ToDictionary(s => s.ProductId, s => s.Quantity);

        return Products.Select(p =>
            new ProductDto(p.Id, p.Name, p.Price, stockById.GetValueOrDefault(p.Id, 0)));
    }
}
