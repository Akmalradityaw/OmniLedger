<?php

namespace App\Traits;

use App\Scopes\StoreScope;

trait HasStoreScope
{
    /**
     * Boot the trait: otomatis apply StoreScope ke model yang pakai trait ini.
     */
    protected static function bootHasStoreScope(): void
    {
        static::addGlobalScope(new StoreScope());
    }
}
