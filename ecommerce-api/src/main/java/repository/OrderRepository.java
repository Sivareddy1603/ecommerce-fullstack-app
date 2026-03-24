package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Get orders for a specific user
    List<Order> findByUserId(Long userId);

}