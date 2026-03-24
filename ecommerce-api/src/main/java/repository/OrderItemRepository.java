package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}