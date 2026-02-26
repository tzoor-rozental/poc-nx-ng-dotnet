FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY libs/contracts/inventory/ libs/contracts/inventory/
COPY apps/inventory/ apps/inventory/

RUN dotnet publish apps/inventory/inventory.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 5001
ENTRYPOINT ["dotnet", "inventory.dll"]
