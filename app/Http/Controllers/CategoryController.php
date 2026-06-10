<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Store a newly created category.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_si' => 'nullable|string|max:255',
            'name_ta' => 'nullable|string|max:255',
            'type' => 'required|in:food,beverage,promotion',
            'sort_order' => 'required|integer|min:0',
        ]);

        Category::create($validated);

        return redirect()->back()->with('success', 'Category created successfully.');
    }

    /**
     * Update the specified category.
     */
    public function update(Request $request, Category $category)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_si' => 'nullable|string|max:255',
            'name_ta' => 'nullable|string|max:255',
            'type' => 'required|in:food,beverage,promotion',
            'sort_order' => 'required|integer|min:0',
        ]);

        $category->update($validated);

        return redirect()->back()->with('success', 'Category updated successfully.');
    }

    /**
     * Remove the specified category.
     */
    public function destroy(Category $category)
    {
        // Prevent deleting category if it has products? Or set products category_id to null (handled by onDelete('set null') / nullOnDelete())
        $category->delete();

        return redirect()->back()->with('success', 'Category deleted successfully.');
    }
}
