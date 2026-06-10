<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name_en');
            $table->string('name_si')->nullable();
            $table->string('name_ta')->nullable();
            $table->enum('type', ['food', 'beverage', 'promotion'])->default('food');
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        // Add category_id to products
        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('category_id')->nullable()->after('category')->constrained('categories')->nullOnDelete();
        });

        // Seed default categories
        $mainsId = DB::table('categories')->insertGetId([
            'name_en' => 'Mains',
            'name_si' => 'ප්‍රධාන ආහාර',
            'name_ta' => 'முக்கிய உணவுகள்',
            'type' => 'food',
            'sort_order' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $startersId = DB::table('categories')->insertGetId([
            'name_en' => 'Starters & Sides',
            'name_si' => 'ආරම්භක ආහාර',
            'name_ta' => 'துவக்கிகள்',
            'type' => 'food',
            'sort_order' => 2,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $dessertsId = DB::table('categories')->insertGetId([
            'name_en' => 'Desserts',
            'name_si' => 'පැණිරස කෑම',
            'name_ta' => 'இனிப்புகள்',
            'type' => 'food',
            'sort_order' => 3,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $drinksId = DB::table('categories')->insertGetId([
            'name_en' => 'Beverages',
            'name_si' => 'පාන වර්ග',
            'name_ta' => 'பானங்கள்',
            'type' => 'beverage',
            'sort_order' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $promosId = DB::table('categories')->insertGetId([
            'name_en' => 'Promotions',
            'name_si' => 'ප්‍රවර්ධන',
            'name_ta' => 'விளம்பரங்கள்',
            'type' => 'promotion',
            'sort_order' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Migrate existing products
        DB::table('products')->where('category', 'food')->update(['category_id' => $mainsId]);
        DB::table('products')->where('category', 'beverage')->update(['category_id' => $drinksId]);
        DB::table('products')->where('category', 'promotion')->update(['category_id' => $promosId]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->dropColumn('category_id');
        });

        Schema::dropIfExists('categories');
    }
};
