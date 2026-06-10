<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\SettingController;
use App\Models\Product;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public Customer Routes
Route::get('/', function () {
    $products = Product::with('category')->where('is_active', true)->get();
    return Inertia::render('Welcome', [
        'products' => $products,
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'tableNumber' => request()->query('tbl_no'),
    ]);
})->name('home');

Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');

// Owner Authenticated Routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard is the Orders Index
    Route::get('/dashboard', [OrderController::class, 'index'])->name('dashboard');
    
    // Product Management CRUD
    Route::resource('products', ProductController::class)->except(['create', 'show', 'edit']);
    
    // Category Management CRUD
    Route::resource('categories', CategoryController::class)->only(['store', 'update', 'destroy']);
    
    // Order Status Update
    Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.update-status');
    
    // Profile Management
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Settings Management
    Route::get('/settings', [SettingController::class, 'edit'])->name('settings.edit');
    Route::post('/settings', [SettingController::class, 'update'])->name('settings.update');
});

require __DIR__.'/auth.php';
