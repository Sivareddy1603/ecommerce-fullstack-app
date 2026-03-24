package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {

    // Find cart item for a specific user and product
    Optional<Cart> findByUserIdAndProduct_Id(Long userId, Long productId);

    // Get all cart items of a user
    List<Cart> findByUserId(Long userId);

}