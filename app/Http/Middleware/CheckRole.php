<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user) {
            abort(403, 'Unauthorized.');
        }

        // HAPUS bypass super_admin — semua user dicek rolenya
        $userRoles = $user->roles->pluck('name')->toArray();

        if (empty(array_intersect($roles, $userRoles))) {
            abort(403, 'Anda tidak memiliki role yang diperlukan.');
        }

        return $next($request);
    }
}
