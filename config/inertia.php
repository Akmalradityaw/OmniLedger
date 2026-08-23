<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Server Side Rendering
    |--------------------------------------------------------------------------
    |
    | Mengaktifkan SSR (Server Side Rendering) untuk Inertia.js.
    | SSR meningkatkan SEO dan performa first-load.
    |
    | Untuk production, set ke true.
    | Untuk development, bisa false (lebih cepat hot-reload).
    |
    */

    'ssr' => [

        'enabled' => env('INERTIA_SSR_ENABLED', false),

        /*
        | URL untuk SSR server (Node.js).
        | Default: http://127.0.0.1:13714
        */
        'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),

    ],

    /*
    |--------------------------------------------------------------------------
    | Testing
    |--------------------------------------------------------------------------
    |
    | Konfigurasi untuk testing environment.
    |
    */

    'testing' => [

        /*
        | Pastikan Inertia tidak mencoba render view saat testing.
        */
        'ensure_pages_exist' => true,

    ],
];
