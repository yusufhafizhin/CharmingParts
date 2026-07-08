<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Store a new order
     */
    public function store(Request $request)
    {
        try {
            // Validasi data
            $validated = $request->validate([
                'customer_name' => 'required|string|max:255',
                'customer_phone' => 'required|string|max:20',
                'customer_email' => 'required|email|max:255',
                'customer_address' => 'required|string',
                'payment_method' => 'required|string',
                'items' => 'required|array|min:1',
                'items.*.id' => 'required|integer|exists:products,id',
                'items.*.qty' => 'required|integer|min:1',
                'total' => 'required|numeric|min:0'
            ]);

            // Mulai transaction
            DB::beginTransaction();

            // Generate order number
            $orderNumber = Order::generateOrderNumber();

            // Create order
            $order = Order::create([
                'order_number' => $orderNumber,
                'customer_name' => $validated['customer_name'],
                'customer_phone' => $validated['customer_phone'],
                'customer_email' => $validated['customer_email'],
                'customer_address' => $validated['customer_address'],
                'payment_method' => $validated['payment_method'],
                'total' => $validated['total'],
                'items' => $validated['items'],
                'status' => Order::STATUS_PENDING,
                'payment_status' => Order::PAYMENT_PENDING
            ]);

            // Update stock for each item
            foreach ($validated['items'] as $item) {
                $product = Product::find($item['id']);
                if ($product) {
                    if ($product->stock < $item['qty']) {
                        throw new \Exception("Stok produk {$product->name} tidak mencukupi");
                    }
                    $product->decrement('stock', $item['qty']);
                }
            }

            // Commit transaction
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Order created successfully',
                'order_id' => $orderNumber,
                'order' => $order
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'error' => 'Validation error',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'error' => 'Failed to create order',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get order by ID
     */
    public function show($id)
    {
        try {
            $order = Order::where('order_number', $id)->orWhere('id', $id)->firstOrFail();
            return response()->json([
                'success' => true,
                'order' => $order
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Order not found',
                'message' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Update order status
     */
    public function updateStatus(Request $request, $id)
    {
        try {
            $validated = $request->validate([
                'status' => 'required|in:pending,paid,shipped,completed,cancelled',
                'payment_status' => 'sometimes|in:pending,paid,failed,refunded'
            ]);

            $order = Order::where('order_number', $id)->orWhere('id', $id)->firstOrFail();
            
            $order->status = $validated['status'];
            if (isset($validated['payment_status'])) {
                $order->payment_status = $validated['payment_status'];
            }
            $order->save();

            return response()->json([
                'success' => true,
                'message' => 'Order status updated',
                'order' => $order
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Failed to update order',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get orders by customer email
     */
    public function byCustomer($email)
    {
        try {
            $orders = Order::where('customer_email', $email)
                ->orderBy('created_at', 'desc')
                ->get();
            
            return response()->json([
                'success' => true,
                'orders' => $orders
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Failed to fetch orders',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}