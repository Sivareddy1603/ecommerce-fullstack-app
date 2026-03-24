package com.sivareddy.ecommerceapi.controller;

import com.sivareddy.ecommerceapi.entity.Order;
import com.sivareddy.ecommerceapi.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Checkout API
    @PostMapping("/checkout")
    public ResponseEntity<Order> checkout() {

        Order order = orderService.checkout();

        return ResponseEntity.ok(order);
    }

    // Get all orders
    @GetMapping
    public ResponseEntity<List<Order>> getOrders() {

        List<Order> orders = orderService.getOrders();

        return ResponseEntity.ok(orders);
    }

    // Get order by ID (optional future feature)
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {

        Order order = orderService.getOrderById(id);

        return ResponseEntity.ok(order);
    }
}