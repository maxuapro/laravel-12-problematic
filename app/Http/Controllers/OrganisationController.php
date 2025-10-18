<?php

namespace App\Http\Controllers;

use App\Models\Organisation;
use App\Http\Requests\StoreOrganisationRequest;
use App\Http\Requests\UpdateOrganisationRequest;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class OrganisationController extends Controller
{
  /**
   * Display a listing of the resource.
   */
  public function index() {}

  /**
   * Show the form for creating a new resource.
   */
  public function create()
  {
    //
  }

  /**
   * Store a newly created resource in storage.
   */
  public function store(StoreOrganisationRequest $request)
  {
    //
  }

  /**
   * Display the specified resource.
   */
  public function show(Organisation $organisation)
  {
    $userId = Auth::id();
    if ($organisation->user_id !== $userId) {
      abort(403, 'Unauthorized');
    }
    //* we must show only orgs that user is part of..
    //* for now we show any orgs
    return Inertia::render('org/index', [
      'organisation' => $organisation,
    ]);
  }

  /**
   * Show the form for editing the specified resource.
   */
  public function edit(Organisation $organisation)
  {
    //
  }

  /**
   * Update the specified resource in storage.
   */
  public function update(UpdateOrganisationRequest $request, Organisation $organisation)
  {
    //
  }

  /**
   * Remove the specified resource from storage.
   */
  public function destroy(Organisation $organisation)
  {
    //
  }
}
