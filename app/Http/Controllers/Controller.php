<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use Inertia\Inertia;
use Inertia\Response;

abstract class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;

    /**
     * Render Inertia page dengan type-hinting untuk intelephense.
     */
    protected function inertia(string $component, array $props = []): Response
    {
        return Inertia::render($component, $props);
    }

    /**
     * Flash success message (untuk SweetAlert di React).
     */
    protected function flashSuccess(string $message): void
    {
        session()->flash('success', $message);
    }

    /**
     * Flash error message.
     */
    protected function flashError(string $message): void
    {
        session()->flash('error', $message);
    }

    /**
     * Flash warning message.
     */
    protected function flashWarning(string $message): void
    {
        session()->flash('warning', $message);
    }

    /**
     * Redirect dengan flash message.
     */
    protected function redirectWithSuccess(string $route, string $message): \Illuminate\Http\RedirectResponse
    {
        return redirect()->route($route)->with('success', $message);
    }
}
