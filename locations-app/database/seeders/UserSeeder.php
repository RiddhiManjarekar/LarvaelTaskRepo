<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name'=>'Admin',
            'email'=>'admin@test.com',
            'password'=>Hash::make('password'),
            'role'=>'admin'
        ]);

        User::create([
            'name'=>'Vendor',
            'email'=>'vendor@test.com',
            'password'=>Hash::make('password'),
            'role'=>'vendor'
        ]);

        User::create([
            'name'=>'Admin2',
            'email'=>'admin2@gmail.com',
            'password'=>Hash::make('admin123'),
            'role'=>'admin'
        ]);

        User::create([
            'name'=>'Vendor2',
            'email'=>'vendor2@gmail.com',
            'password'=>Hash::make('vendor123'),
            'role'=>'vendor'
        ]);


    }
}
