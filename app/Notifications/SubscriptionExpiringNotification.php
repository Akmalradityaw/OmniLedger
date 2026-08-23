<?php

namespace App\Notifications;

use App\Models\Store;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class SubscriptionExpiringNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected Store $store;
    protected int $daysRemaining;

    public function __construct(Store $store, int $daysRemaining)
    {
        $this->store = $store;
        $this->daysRemaining = $daysRemaining;
    }

    /**
     * Get the notification's delivery channels.
     */
    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("📅 Langganan Hampir Berakhir - {$this->store->name}")
            ->line("Langganan toko '{$this->store->name}' akan berakhir dalam {$this->daysRemaining} hari.")
            ->line("Paket saat ini: " . ucfirst($this->store->subscription_plan))
            ->line("Tanggal expired: " . $this->store->subscription_expired_at->format('d/m/Y'))
            ->action('Perpanjang Langganan', route('store.dashboard'))
            ->line('Segera perpanjang untuk menghindari penghentian layanan.');
    }

    /**
     * Get the array representation of the notification (database).
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'subscription_expiring',
            'store_id' => $this->store->id,
            'store_name' => $this->store->name,
            'days_remaining' => $this->daysRemaining,
            'plan' => $this->store->subscription_plan,
            'expired_at' => $this->store->subscription_expired_at?->format('Y-m-d'),
            'message' => "Langganan '{$this->store->name}' berakhir dalam {$this->daysRemaining} hari",
            'action_url' => route('store.dashboard'),
        ];
    }
}
