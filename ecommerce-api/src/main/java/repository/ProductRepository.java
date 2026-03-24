package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    /* Search products by name */
    List<Product> findByNameContainingIgnoreCase(String name);

    /* Get products by category with pagination */
    Page<Product> findByCategoryId(Long categoryId, Pageable pageable);

}