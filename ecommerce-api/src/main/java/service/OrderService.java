//package com.sivareddy.ecommerceapi.service;
//
//import com.sivareddy.ecommerceapi.entity.*;
//import com.sivareddy.ecommerceapi.repository.CartRepository;
//import com.sivareddy.ecommerceapi.repository.OrderItemRepository;
//import com.sivareddy.ecommerceapi.repository.OrderRepository;
//import com.sivareddy.ecommerceapi.repository.ProductRepository;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.time.LocalDateTime;
//import java.util.List;
//
//@Service
//public class OrderService {
//
//    private final CartRepository cartRepository;
//    private final OrderRepository orderRepository;
//    private final OrderItemRepository orderItemRepository;
//    private final ProductRepository productRepository;
//
//    public OrderService(
//            CartRepository cartRepository,
//            OrderRepository orderRepository,
//            OrderItemRepository orderItemRepository,
//            ProductRepository productRepository
//    ) {
//        this.cartRepository = cartRepository;
//        this.orderRepository = orderRepository;
//        this.orderItemRepository = orderItemRepository;
//        this.productRepository = productRepository;
//    }
//
//    // Checkout and create order
//    @Transactional
//    public Order checkout() {
//
//        List<Cart> cartItems = cartRepository.findAll();
//
//        if (cartItems.isEmpty()) {
//            throw new RuntimeException("Cart is empty");
//        }
//
//        Order order = new Order();
//        order.setOrderDate(LocalDateTime.now());
//
//        double total = 0;
//
//        // calculate total first
//        for (Cart cart : cartItems) {
//
//            Product product = cart.getProduct();
//
//            if (product.getQuantity() < cart.getQuantity()) {
//                throw new RuntimeException(
//                        "Not enough stock for product: " + product.getName()
//                );
//            }
//
//            total += product.getPrice() * cart.getQuantity();
//        }
//
//        // set total before saving
//        order.setTotalAmount(total);
//
//        order = orderRepository.save(order);
//
//        // create order items
//        for (Cart cart : cartItems) {
//
//            Product product = cart.getProduct();
//
//            OrderItem item = new OrderItem();
//            item.setOrder(order);
//            item.setProduct(product);
//            item.setQuantity(cart.getQuantity());
//            item.setPrice(product.getPrice());
//
//            orderItemRepository.save(item);
//
//            // reduce stock
//            product.setQuantity(product.getQuantity() - cart.getQuantity());
//            productRepository.save(product);
//        }
//
//        // clear cart
//        cartRepository.deleteAll();
//
//        return order;
//    }
//
//    // Get all orders
//    public List<Order> getOrders() {
//        return orderRepository.findAll();
//    }
//
//    // Get order by id
//    public Order getOrderById(Long id) {
//
//        return orderRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Order not found"));
//    }
//}


package com.sivareddy.ecommerceapi.service;

import com.sivareddy.ecommerceapi.entity.*;
import com.sivareddy.ecommerceapi.repository.CartRepository;
import com.sivareddy.ecommerceapi.repository.OrderItemRepository;
import com.sivareddy.ecommerceapi.repository.OrderRepository;
import com.sivareddy.ecommerceapi.repository.ProductRepository;
import com.sivareddy.ecommerceapi.repository.UserRepository;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            CartRepository cartRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        this.cartRepository = cartRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Order checkout() {

        // 🔹 Get logged-in user email from JWT
        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Cart> cartItems = cartRepository.findAll();

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        Order order = new Order();
        order.setOrderDate(LocalDateTime.now());
        order.setUser(user);
        order.setStatus("PLACED");

        double total = 0;

        for (Cart cart : cartItems) {

            Product product = cart.getProduct();

            if (product.getQuantity() < cart.getQuantity()) {
                throw new RuntimeException(
                        "Not enough stock for product: " + product.getName()
                );
            }

            total += product.getPrice() * cart.getQuantity();
        }

        order.setTotalAmount(total);
        order = orderRepository.save(order);

        for (Cart cart : cartItems) {

            Product product = cart.getProduct();

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(cart.getQuantity());
            item.setPrice(product.getPrice());

            orderItemRepository.save(item);

            product.setQuantity(product.getQuantity() - cart.getQuantity());
            productRepository.save(product);
        }

        cartRepository.deleteAll();

        return order;
    }

    // 🔹 Get only logged-in user's orders
    public List<Order> getOrders() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return orderRepository.findByUserId(user.getId());
    }

    public Order getOrderById(Long id) {

        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}