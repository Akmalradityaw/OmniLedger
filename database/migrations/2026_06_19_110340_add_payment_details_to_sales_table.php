<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sales', function (Blueprint $table) {
            $table->foreignId('customer_id')->nullable()->after('customer_name')->constrained('customers')->nullOnDelete();
            $table->string('reference_number')->nullable()->after('payment_method');
            $table->string('bank_name')->nullable()->after('reference_number');
            $table->string('bank_account_name')->nullable()->after('bank_name');
            $table->date('due_date')->nullable()->after('bank_account_name');
            $table->decimal('paid_amount', 15, 2)->default(0)->after('grand_total');
            $table->decimal('change_amount', 15, 2)->default(0)->after('paid_amount');
        });
    }

    public function down(): void
    {
        Schema::table('sales', function (Blueprint $table) {
            $table->dropForeign(['customer_id']);
            $table->dropColumn([
                'customer_id',
                'reference_number',
                'bank_name',
                'bank_account_name',
                'due_date',
                'paid_amount',
                'change_amount',
            ]);
        });
    }
};
