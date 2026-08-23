<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stores', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('domain')->nullable()->unique();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->text('address')->nullable();
            $table->string('logo')->nullable();
            $table->string('primary_color')->default('#F59E0B'); // amber-500 / kuning
            $table->string('secondary_color')->nullable();
            $table->string('footer_text')->nullable();
            $table->string('subscription_plan')->default('basic'); // basic, premium, enterprise
            $table->timestamp('subscription_expired_at')->nullable();
            $table->string('status')->default('active'); // active, suspended, expired
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stores');
    }
};
