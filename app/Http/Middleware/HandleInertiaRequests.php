<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'settings' => [
                'shop_name_en' => \App\Models\Setting::get('shop_name_en', 'Digital Menu'),
                'shop_name_si' => \App\Models\Setting::get('shop_name_si', 'නෙක්සස් බිස්ට්‍රෝ'),
                'shop_name_ta' => \App\Models\Setting::get('shop_name_ta', 'நெக்ஸஸ் பிஸ்ட்ரோ'),
                'shop_logo' => \App\Models\Setting::get('shop_logo'),
            ],
        ];
    }
}
