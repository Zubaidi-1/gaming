<?php

namespace App\Http\Controllers;

use App\Models\Together;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TogetherController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return inertia('Together/Index');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('Together/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $request->validate([
            'game_name' => 'required|string|max:255',
            'group_name' => 'required|string|max:255',
            'description' => 'required|string',
            'platform' => 'required|string|max:255',
            'scheduled_time' => 'required|date',
            'players_wanted' => 'required|integer|min:1',
            'players_joined' => 'required|integer|min:0',
            'is_public' => 'required|boolean',
        ]);

        Together::create([
            'game_name' => $request->game_name,
            'group_name' => $request->group_name,
            'description' => $request->description,
            'platform' => $request->platform,
            'user_id' => Auth::id(),
            'scheduled_time' => $request->scheduled_time,
            'players_wanted' => $request->players_wanted,
            'players_joined' => $request->players_joined,
            'is_public' => $request->is_public,
        ]);
        return redirect()->route("together.index");
    }

    /**
     * Display the specified resource.
     */
    public function show(Together $together)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Together $together)
    {
        //
    }

    // * Show resources
    public function showAll(){
        // TODO: Add a user group relationship 
        // TODO: Pass user's name to the view
        $groups = Together::whereFuture("scheduled_time")->get();
        return inertia("Together/Groups", ['groups' => $groups]);
    }
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Together $together)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Together $together)
    {
        //
    }
}
