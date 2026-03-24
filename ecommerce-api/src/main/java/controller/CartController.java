package com.sivareddy.ecommerceapi.controller;

import com.sivareddy.ecommerceapi.entity.Cart;
import com.sivareddy.ecommerceapi.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    // Add product to cart
    @PostMapping("/add")
    public Cart addToCart(
            @RequestParam Long productId,
            @RequestParam int quantity
    ) {
        return cartService.addToCart(productId, quantity);
    }

    // Get all cart items
    @GetMapping
    public List<Cart> getCartItems() {
        return cartService.getCartItems();
    }

    // Increase quantity
    @PutMapping("/increase/{id}")
    public Cart increaseQuantity(@PathVariable Long id) {
        return cartService.increaseQuantity(id);
    }

    // Decrease quantity
    @PutMapping("/decrease/{id}")
    public Cart decreaseQuantity(@PathVariable Long id) {
        return cartService.decreaseQuantity(id);
    }

    // Remove item from cart
    @DeleteMapping("/remove/{id}")
    public String removeFromCart(@PathVariable Long id) {

        cartService.removeFromCart(id);

        return "Item removed from cart successfully";
    }
}