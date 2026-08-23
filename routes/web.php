<?php

use App\Http\Controllers\Store\{
    BackupController,
    CashFlowController,
    CustomerController,
    CategoryController,
    DashboardController,
    ExpenseCategoryController,
    ExpenseController,
    PosController,
    ProductController,
    PurchaseController,
    ReportController,
    RoleController,
    SaleController,
    SettingController,
    SupplierController,
    UnitController,
    UserController,
    ActivityLogController,
};
use App\Http\Controllers\SuperAdmin\{
    StoreController as SuperAdminStoreController,
    SubscriptionController,
    PlanController,
    AdminUserController,
    AdminRoleController,
    GlobalSettingController,
    DashboardController as SuperAdminDashboardController,
};
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Public routes
Route::get('/', function () {
    return redirect()->route('login');
});

// Subscription status pages
Route::get('/subscription/expired', function () {
    return inertia('Subscription/Expired');
})->name('subscription.expired');

Route::get('/subscription/suspended', function () {
    return inertia('Subscription/Suspended');
})->name('subscription.suspended');

// Auth routes
require __DIR__ . '/auth.php';

// Notifications
Route::middleware('auth')->group(function () {
    Route::get('/notifications', [App\Http\Controllers\NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/notifications/{notification}/read', [App\Http\Controllers\NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/notifications/mark-all-read', [App\Http\Controllers\NotificationController::class, 'markAllAsRead'])->name('notifications.markAllRead');
    Route::delete('/notifications/{notification}', [App\Http\Controllers\NotificationController::class, 'destroy'])->name('notifications.destroy');
    Route::get('/notifications/unread-count', [App\Http\Controllers\NotificationController::class, 'unreadCount'])->name('notifications.unreadCount');
    Route::get('/notifications/latest', [App\Http\Controllers\NotificationController::class, 'latest'])->name('notifications.latest');
});

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {

    // ========================================
    // SUPER ADMIN ROUTES
    // ========================================
    Route::prefix('admin')->name('admin.')->group(function () {

        // Dashboard
        Route::get('/dashboard', [SuperAdminDashboardController::class, 'index'])
            ->middleware('permission:view_stores')
            ->name('dashboard');

        // Manajemen Toko
        Route::middleware('permission:view_stores')->group(function () {
            Route::get('/stores', [SuperAdminStoreController::class, 'index'])->name('stores.index');
            Route::get('/stores/{store}', [SuperAdminStoreController::class, 'show'])->name('stores.show');
        });

        Route::middleware('permission:create_stores')->group(function () {
            Route::get('/stores/create', [SuperAdminStoreController::class, 'create'])->name('stores.create');
            Route::post('/stores', [SuperAdminStoreController::class, 'store'])->name('stores.store');
        });

        Route::middleware('permission:edit_stores')->group(function () {
            Route::get('/stores/{store}/edit', [SuperAdminStoreController::class, 'edit'])->name('stores.edit');
            Route::put('/stores/{store}', [SuperAdminStoreController::class, 'update'])->name('stores.update');
        });

        Route::middleware('permission:suspend_stores')->group(function () {
            Route::put('stores/{store}/suspend', [SuperAdminStoreController::class, 'suspend'])->name('stores.suspend');
            Route::put('stores/{store}/activate', [SuperAdminStoreController::class, 'activate'])->name('stores.activate');
        });

        Route::middleware('permission:delete_stores')->group(function () {
            Route::delete('/stores/{store}', [SuperAdminStoreController::class, 'destroy'])->name('stores.destroy');
        });

        // Paket Langganan (Plans)
        Route::middleware('permission:view_plans')->group(function () {
            Route::get('/plans', [PlanController::class, 'index'])->name('plans.index');
        });
        Route::middleware('permission:create_plans')->group(function () {
            Route::get('/plans/create', [PlanController::class, 'create'])->name('plans.create');
            Route::post('/plans', [PlanController::class, 'store'])->name('plans.store');
        });
        Route::middleware('permission:edit_plans')->group(function () {
            Route::get('/plans/{plan}/edit', [PlanController::class, 'edit'])->name('plans.edit');
            Route::put('/plans/{plan}', [PlanController::class, 'update'])->name('plans.update');
        });
        Route::middleware('permission:delete_plans')->group(function () {
            Route::delete('/plans/{plan}', [PlanController::class, 'destroy'])->name('plans.destroy');
        });

        // Subscription
        Route::middleware('permission:manage_subscriptions')->group(function () {
            Route::resource('subscriptions', SubscriptionController::class);
            Route::put('subscriptions/{subscription}/cancel', [SubscriptionController::class, 'cancel'])->name('subscriptions.cancel');
        });

        // Admin Users
        Route::middleware('permission:view_admin_users')->group(function () {
            Route::get('/admin-users', [AdminUserController::class, 'index'])->name('admin-users.index');
        });
        Route::middleware('permission:create_admin_users')->group(function () {
            Route::get('/admin-users/create', [AdminUserController::class, 'create'])->name('admin-users.create');
            Route::post('/admin-users', [AdminUserController::class, 'store'])->name('admin-users.store');
        });
        Route::middleware('permission:edit_admin_users')->group(function () {
            Route::get('/admin-users/{user}/edit', [AdminUserController::class, 'edit'])->name('admin-users.edit');
            Route::put('/admin-users/{user}', [AdminUserController::class, 'update'])->name('admin-users.update');
        });
        Route::middleware('permission:delete_admin_users')->group(function () {
            Route::delete('/admin-users/{user}', [AdminUserController::class, 'destroy'])->name('admin-users.destroy');
        });

        // Admin Roles
        Route::middleware('permission:view_admin_roles')->group(function () {
            Route::get('/admin-roles', [AdminRoleController::class, 'index'])->name('admin-roles.index');
        });
        Route::middleware('permission:create_admin_roles')->group(function () {
            Route::get('/admin-roles/create', [AdminRoleController::class, 'create'])->name('admin-roles.create');
            Route::post('/admin-roles', [AdminRoleController::class, 'store'])->name('admin-roles.store');
        });
        Route::middleware('permission:edit_admin_roles')->group(function () {
            Route::get('/admin-roles/{role}/edit', [AdminRoleController::class, 'edit'])->name('admin-roles.edit');
            Route::put('/admin-roles/{role}', [AdminRoleController::class, 'update'])->name('admin-roles.update');
        });
        Route::middleware('permission:delete_admin_roles')->group(function () {
            Route::delete('/admin-roles/{role}', [AdminRoleController::class, 'destroy'])->name('admin-roles.destroy');
        });

        // Role Switcher
        Route::post('/switch-role/{role}', function (\App\Models\Role $role) {
            $user = auth()->user();

            if (!$user->roles->contains($role->id)) {
                abort(403);
            }

            if ($role->id === session('active_role_id')) {
                session()->forget('active_role_id');
            } else {
                session(['active_role_id' => $role->id]);
            }

            return back();
        })->name('admin.switch-role');

        // Setting Global
        Route::middleware('permission:manage_global_settings')->group(function () {
            Route::get('settings', [GlobalSettingController::class, 'index'])->name('settings.index');
            Route::put('settings', [GlobalSettingController::class, 'update'])->name('settings.update');
        });
    });

    // ========================================
    // STORE ROUTES
    // ========================================
    Route::prefix('store')->name('store.')->middleware(['store.subscription'])->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('/pos', [PosController::class, 'index'])->name('pos.index');
        Route::post('/pos/scan', [PosController::class, 'scan'])->name('pos.scan');

        Route::resource('products', ProductController::class);
        // Route::get('products/{product}/barcode', [ProductController::class, 'barcode'])->name('products.barcode');
        Route::post('products/bulk-delete', [ProductController::class, 'bulkDelete'])->name('products.bulk-delete');

        Route::resource('categories', CategoryController::class)->except(['show']);
        Route::resource('units', UnitController::class)->except(['show']);
        Route::resource('suppliers', SupplierController::class);

        Route::resource('purchases', PurchaseController::class)->except(['edit', 'update']);

        Route::resource('sales', SaleController::class)->except(['create', 'store']);
        Route::get('sales/{sale}/receipt', [SaleController::class, 'receipt'])->name('sales.receipt');
        Route::post('sales/{sale}/refund', [SaleController::class, 'refund'])->name('sales.refund');
        Route::get('sales/{sale}/receipt-data', [SaleController::class, 'receiptData'])->name('sales.receipt-data');

        Route::post('transactions', [PosController::class, 'store'])->name('transactions.store');

        Route::resource('expenses', ExpenseController::class);
        Route::resource('expense-categories', ExpenseCategoryController::class)->except(['show']);

        Route::get('cash-flow', [CashFlowController::class, 'index'])->name('cash-flow.index');

        Route::post('customers/quick-store', [CustomerController::class, 'quickStore'])->name('customers.quick-store');

        Route::prefix('reports')->name('reports.')->group(function () {
            Route::get('/sales', [ReportController::class, 'sales'])->name('sales');
            Route::get('/financial', [ReportController::class, 'financial'])->name('financial');
            Route::get('/stock', [ReportController::class, 'stock'])->name('stock');
            Route::get('/products', [ReportController::class, 'products'])->name('products');
            Route::get('/suppliers', [ReportController::class, 'suppliers'])->name('suppliers');
            Route::get('/users', [ReportController::class, 'users'])->name('users');
        });

        Route::middleware(['role:owner,store_manager'])->group(function () {
            Route::resource('users', UserController::class);
            Route::resource('roles', RoleController::class)->except(['show']);
        });

        Route::middleware(['role:owner,store_manager'])->group(function () {
            Route::get('backups', [BackupController::class, 'index'])->name('backups.index');
            Route::post('backups/create', [BackupController::class, 'create'])->name('backups.create');
            Route::get('backups/{backup}/download', [BackupController::class, 'download'])->name('backups.download');
            Route::post('backups/{backup}/restore', [BackupController::class, 'restore'])->name('backups.restore');
            Route::post('backups/import', [BackupController::class, 'import'])->name('backups.import');
        });

        Route::middleware(['role:owner,store_manager'])->group(function () {
            Route::get('settings', [SettingController::class, 'index'])->name('settings.index');
            Route::put('settings', [SettingController::class, 'update'])->name('settings.update');
        });

        Route::middleware(['role:owner,auditor'])->group(function () {
            Route::get('activity-logs', [ActivityLogController::class, 'index'])->name('activity-logs.index');
        });
    });
});

// Profile
Route::middleware('auth')->group(function () {
    Route::get('/profile', [App\Http\Controllers\ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [App\Http\Controllers\ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [App\Http\Controllers\ProfileController::class, 'destroy'])->name('profile.destroy');
});
