<?php

namespace App\Providers;

use App\Services\BackupService;
use App\Services\CashFlowService;
use App\Services\ProductService;
use App\Services\PurchaseService;
use App\Services\ReportService;
use App\Services\SaleService;
use App\Services\SettingService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Register Service Classes sebagai singleton
        $this->app->singleton(ProductService::class, fn($app) => new ProductService());
        $this->app->singleton(CashFlowService::class, fn($app) => new CashFlowService());
        $this->app->singleton(SettingService::class, fn($app) => new SettingService());
        $this->app->singleton(ReportService::class, fn($app) => new ReportService());
        $this->app->singleton(BackupService::class, fn($app) => new BackupService());

        // PurchaseService & SaleService butuh dependency injection
        $this->app->singleton(PurchaseService::class, function ($app) {
            return new PurchaseService(
                $app->make(ProductService::class),
                $app->make(CashFlowService::class)
            );
        });

        $this->app->singleton(SaleService::class, function ($app) {
            return new SaleService(
                $app->make(ProductService::class),
                $app->make(CashFlowService::class)
            );
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
