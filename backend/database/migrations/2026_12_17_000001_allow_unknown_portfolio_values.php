<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('experience', function (Blueprint $table) {
            $table->date('start_date')->nullable()->change();
        });

        Schema::table('skills', function (Blueprint $table) {
            $table->unsignedTinyInteger('level')->nullable()->change();
        });
    }

    public function down(): void
    {
        if (DB::table('experience')->whereNull('start_date')->exists()) {
            throw new LogicException('Resolve missing experience start dates before reverting this migration.');
        }

        DB::table('skills')->whereNull('level')->update(['level' => 0]);

        Schema::table('skills', function (Blueprint $table) {
            $table->unsignedTinyInteger('level')->default(0)->change();
        });

        Schema::table('experience', function (Blueprint $table) {
            $table->date('start_date')->change();
        });
    }
};
