<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class WebController extends Controller
{
    public function index()
    {
        // Ambil semua produk
        $products = Product::all();
        
        // Kirim ke view
        return view('index', compact('products'));
    }

    public function catalog()
    {
        $products = Product::all();
        return view('catalog', compact('products'));
    }
}