package com.sivareddy.ecommerceapi.service;

import com.sivareddy.ecommerceapi.entity.Cart;
import com.sivareddy.ecommerceapi.entity.Product;
import com.sivareddy.ecommerceapi.entity.User;
import com.sivareddy.ecommerceapi.repository.CartRepository;
import com.sivareddy.ecommerceapi.repository.ProductRepository;
import com.sivareddy.ecommerceapi.repository.UserRepository;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartRepository cartRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in user
    private User getLoggedInUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Add product to cart
    public Cart addToCart(Long productId, int quantity) {

        User user = getLoggedInUser();

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getQuantity() < quantity) {
            throw new RuntimeException("Not enough stock");
        }

        // check if product already in user's cart
        Cart cart = cartRepository
                .findByUserIdAndProduct_Id(user.getId(), productId)
                .orElse(null);

        if (cart != null) {

            cart.setQuantity(cart.getQuantity() + quantity);

        } else {

            cart = new Cart();
            cart.setUser(user);
            cart.setProduct(product);
            cart.setQuantity(quantity);
        }

        return cartRepository.save(cart);
    }

    // Get logged-in user's cart items
    public List<Cart> getCartItems() {

        User user = getLoggedInUser();

        return cartRepository.findByUserId(user.getId());
    }

    // Increase quantity
    public Cart increaseQuantity(Long id) {

        Cart cart = cartRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cart.setQuantity(cart.getQuantity() + 1);

        return cartRepository.save(cart);
    }

    // Decrease quantity
    public Cart decreaseQuantity(Long id) {

        Cart cart = cartRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        if (cart.getQuantity() > 1) {

            cart.setQuantity(cart.getQuantity() - 1);
            return cartRepository.save(cart);

        } else {

            cartRepository.delete(cart);
            return cart;
        }
    }

    // Remove item
    public void removeFromCart(Long id) {
        cartRepository.deleteById(id);
    }
}