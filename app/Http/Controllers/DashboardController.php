<?php

namespace App\Http\Controllers;

use App\Models\Deals;
use App\Models\DealStore;
use App\Models\UserBuild;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $userBuild = UserBuild::where('user_id', Auth::id())->firstOrFail();
        $deals  = Deals::latest()->take(10)->get();
        $stores = DealStore::all();
        return inertia('Dashboard', [
            'userBuild' => $userBuild,
            'deals' => $deals,
            'stores' => $stores
        ]);
    }
}
