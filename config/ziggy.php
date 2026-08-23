<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Ziggy Filtering
    |--------------------------------------------------------------------------
    |
    | Daftar route yang TIDAK akan di-expose ke frontend.
    |
    */
    'except' => [
        '_debugbar.*',
        'horizon.*',
        // 'admin.*',       // <-- COMMENT / HAPUS INI! Super Admin perlu akses route ini
        'api.*',
        'sanctum.*',
        'ignition.*',
    ],

    /*
    |--------------------------------------------------------------------------
    | Ziggy Groups
    |--------------------------------------------------------------------------
    */
    'groups' => [
        'store' => [
            'store.*',
        ],
        'auth' => [
            'login',
            'register',
            'logout',
            'password.*',
            'verification.*',
        ],
    ],

    'middleware' => [
        //
    ],

    'skip' => [
        //
    ],
];
