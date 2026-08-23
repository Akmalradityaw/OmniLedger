<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        // Buat Super Admin (store_id = NULL, tanpa toko)
        $superAdmin = User::updateOrCreate(
            ['email' => 'sa@gmail.com'],
            [
                'store_id' => null,
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // Assign role super_admin ke Super Admin
        $superAdminRole = Role::where('name', 'super_admin')
            ->whereNull('store_id')
            ->first();

        if ($superAdminRole) {
            // Sync tanpa detach role lain (jika ada)
            $superAdmin->roles()->syncWithoutDetaching([$superAdminRole->id]);
        }

        $this->command->info('Super Admin berhasil dibuat!');
        $this->command->info('Email: sa@gmail.com');
        $this->command->info('Password: password');
    }
}
