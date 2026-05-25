using Microsoft.Extensions.Hosting;

namespace EcommerceApi.BackgroundJobs;

public class EmailBackgroundService : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            Console.WriteLine($"Email worker running: {DateTime.Now}");

            await Task.Delay(5000, stoppingToken);
        }
    }
}
