<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = trim((string) config('services.admin.email', ''));
        $password = (string) config('services.admin.password', '');

        if ($email === '' && $password === '') {
            $this->command?->info('Akun admin dilewati; isi ADMIN_EMAIL dan ADMIN_PASSWORD untuk membuat atau memperbaruinya.');

            return;
        }

        if (! filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 16) {
            throw new \RuntimeException('ADMIN_EMAIL harus valid dan ADMIN_PASSWORD harus berisi minimal 16 karakter.');
        }

        User::updateOrCreate(
            ['email' => $email],
            [
                'name' => trim((string) config('services.admin.name', 'Admin Berkah Jaya')) ?: 'Admin Berkah Jaya',
                'password' => Hash::make($password),
            ]
        );
    }
}
