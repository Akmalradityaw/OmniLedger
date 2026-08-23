<?php

namespace App\Notifications;

use App\Models\Product;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class StockLowNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected Product $product;

    public function __construct(Product $product)
    {
        $this->product = $product;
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
            ->subject("⚠️ Stok Menipis: {$this->product->name}")
            ->line("Stok produk '{$this->product->name}' tinggal {$this->product->stock} unit.")
            ->line("Minimum stok: {$this->product->min_stock}")
            ->action('Lihat Produk', route('store.products.show', $this->product->id))
            ->line('Segera lakukan pembelian untuk mengisi stok.');
    }

    /**
     * Get the array representation of the notification (database).
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'stock_low',
            'product_id' => $this->product->id,
            'product_name' => $this->product->name,
            'current_stock' => $this->product->stock,
            'min_stock' => $this->product->min_stock,
            'message' => "Stok '{$this->product->name}' tinggal {$this->product->stock} (min: {$this->product->min_stock})",
            'action_url' => route('store.products.show', $this->product->id),
        ];
    }
}
