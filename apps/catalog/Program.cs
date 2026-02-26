using Inventory.Contracts;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddGrpcClient<InventoryService.InventoryServiceClient>(o =>
    o.Address = new Uri(builder.Configuration["Inventory:Address"]!));

var app = builder.Build();

app.MapControllers();

app.Run();
