<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Display a listing of the orders for the Shop Owner.
     */
    public function index()
    {
        $orders = Order::with('items')->orderByRaw("CASE 
            WHEN status = 'pending' THEN 1 
            WHEN status = 'preparing' THEN 2 
            WHEN status = 'completed' THEN 3 
            WHEN status = 'cancelled' THEN 4 
            ELSE 5 
        END")->orderBy('created_at', 'desc')->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    /**
     * Store a newly created order (Customer Flow).
     */
    public function store(Request $request)
    {
        $request->validate([
            'table_number' => 'required|string|max:50',
            'notes' => 'nullable|string|max:500',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $tableNumber = $request->input('table_number');
        $notes = $request->input('notes');
        $itemsData = $request->input('items');

        $totalPrice = 0.00;
        $orderItems = [];

        foreach ($itemsData as $item) {
            $product = Product::findOrFail($item['product_id']);
            
            // Skip inactive products
            if (!$product->is_active) {
                return redirect()->back()->withErrors([
                    'items' => "Product '{$product->name_en}' is currently unavailable."
                ]);
            }

            $price = (float) $product->price;
            $qty = (int) $item['quantity'];
            $totalPrice += $price * $qty;

            $orderItems[] = [
                'product_id' => $product->id,
                'product_name_en' => $product->name_en,
                'product_name_si' => $product->name_si,
                'product_name_ta' => $product->name_ta,
                'quantity' => $qty,
                'price' => $price,
            ];
        }

        // Create Order
        $order = Order::create([
            'table_number' => $tableNumber,
            'notes' => $notes,
            'status' => 'pending',
            'total_price' => $totalPrice,
        ]);

        // Create Order Items
        foreach ($orderItems as $orderItem) {
            $orderItem['order_id'] = $order->id;
            OrderItem::create($orderItem);
        }

        // Broadcast the order placed event
        event(new \App\Events\OrderPlaced($order));

        // Return order ID so client-side can save it in localStorage/cookie for active tracking
        return redirect()->route('orders.show', $order->id)->with('success', 'Order placed successfully.');
    }

    /**
     * Display the specified order (Customer Order Tracking).
     */
    public function show(Order $order)
    {
        $order->load('items');
        return Inertia::render('Orders/Show', [
            'order' => $order
        ]);
    }

    /**
     * Update the order status (Shop Owner).
     */
    public function updateStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,preparing,completed,cancelled'
        ]);

        $order->update($validated);

        return redirect()->back()->with('success', 'Order status updated to ' . $validated['status'] . '.');
    }
}
