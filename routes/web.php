<?php

use App\Http\Controllers\OrganisationController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Organisation;
use Illuminate\Support\Facades\Auth;

Route::get('/', function () {
  return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
  // Route::get('dashboard', function () {
  //   return Inertia::render('dashboard');
  // })->name('dashboard');

  Route::get('/dashboard', function () {
    $userId = Auth::id();
    $organisations = Organisation::where('user_id', $userId)->get();

    return Inertia::render('dashboard', [
      'organisations' => $organisations,
    ]);
  })->name('dashboard');

  Route::get('testpage', function () {
    return Inertia::render('testpage');
  })->name('testpage');

  // Route::get('tasks', function () {
  //   return Inertia::render('tasks/index');
  // })->name('tasks.index');
  Route::resource('tasks', TaskController::class);

  //* This is our nested routing for Organisation
  Route::prefix('org/{organisation}')->name('org.')->group(function () {
    Route::get('/', [OrganisationController::class, 'show']);
  });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
