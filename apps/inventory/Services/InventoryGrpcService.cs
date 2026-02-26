using Grpc.Core;
using Inventory.Contracts;

namespace Inventory.Services;

public class InventoryGrpcService : InventoryService.InventoryServiceBase
{
    private static readonly Dictionary<string, int> Stock = new()
    {
        ["p1"] = 42,
        ["p2"] = 0,
        ["p3"] = 7,
        ["p4"] = 15,
        ["p5"] = 3,
    };

    public override Task<GetStockLevelsResponse> GetStockLevels(
        GetStockLevelsRequest request, ServerCallContext context)
    {
        var response = new GetStockLevelsResponse();

        foreach (var id in request.ProductIds)
        {
            response.Levels.Add(new StockLevel
            {
                ProductId = id,
                Quantity  = Stock.GetValueOrDefault(id, 0),
            });
        }

        return Task.FromResult(response);
    }
}
