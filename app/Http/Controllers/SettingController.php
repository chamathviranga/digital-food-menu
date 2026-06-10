<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    /**
     * Display the settings edit form.
     */
    public function edit()
    {
        return Inertia::render('Settings/Edit', [
            'settings' => [
                'shop_name_en' => Setting::get('shop_name_en', 'Digital Menu'),
                'shop_name_si' => Setting::get('shop_name_si', 'නෙක්සස් බිස්ට්‍රෝ'),
                'shop_name_ta' => Setting::get('shop_name_ta', 'நெக்ஸஸ் பிஸ்ட்ரோ'),
                'shop_logo' => Setting::get('shop_logo'),
            ]
        ]);
    }

    /**
     * Update the settings in database.
     */
    public function update(Request $request)
    {
        $request->validate([
            'shop_name_en' => 'required|string|max:255',
            'shop_name_si' => 'nullable|string|max:255',
            'shop_name_ta' => 'nullable|string|max:255',
            'shop_logo' => 'nullable|image|max:2048',
            'remove_logo' => 'nullable|boolean',
        ]);

        Setting::set('shop_name_en', $request->input('shop_name_en'));
        Setting::set('shop_name_si', $request->input('shop_name_si'));
        Setting::set('shop_name_ta', $request->input('shop_name_ta'));

        if ($request->boolean('remove_logo')) {
            $oldLogo = Setting::get('shop_logo');
            if ($oldLogo) {
                $oldPath = str_replace('/storage/', '', $oldLogo);
                Storage::disk('public')->delete($oldPath);
            }
            Setting::set('shop_logo', null);
        } elseif ($request->hasFile('shop_logo')) {
            // Delete old logo if it exists
            $oldLogo = Setting::get('shop_logo');
            if ($oldLogo) {
                $oldPath = str_replace('/storage/', '', $oldLogo);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('shop_logo')->store('settings', 'public');
            Setting::set('shop_logo', '/storage/' . $path);
        }

        return redirect()->route('settings.edit')->with('success', 'Settings updated successfully.');
    }
}
