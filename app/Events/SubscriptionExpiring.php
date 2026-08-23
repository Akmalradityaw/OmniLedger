<?php

namespace App\Events;

use App\Models\Store;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class SubscriptionExpiring
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public Store $store;
    public int $daysRemaining;

    public function __construct(Store $store, int $daysRemaining)
    {
        $this->store = $store;
        $this->daysRemaining = $daysRemaining;
    }
}
