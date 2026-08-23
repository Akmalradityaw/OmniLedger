<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Inertia\Response;

class ActivityLogController extends Controller
{
    /**
     * Display a listing of activity logs.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $logs = ActivityLog::with('user:id,name')
            ->where('store_id', $storeId)
            ->when($request->action, fn($q, $action) => $q->where('action', $action))
            ->when($request->module, fn($q, $module) => $q->where('module', $module))
            ->when($request->user_id, fn($q, $userId) => $q->where('user_id', $userId))
            ->when($request->date_from, fn($q, $d) => $q->whereDate('created_at', '>=', $d))
            ->when($request->date_to, fn($q, $d) => $q->whereDate('created_at', '<=', $d))
            ->latest()
            ->paginate(50)
            ->withQueryString();

        return $this->inertia('Store/ActivityLogs/Index', [
            'logs' => $logs,
            'filters' => $request->only(['action', 'module', 'user_id', 'date_from', 'date_to']),
            'actions' => ['create', 'update', 'delete', 'export', 'print', 'login', 'logout'],
            'modules' => ['products', 'sales', 'purchases', 'users', 'roles', 'expenses', 'settings', 'backups'],
        ]);
    }
}
