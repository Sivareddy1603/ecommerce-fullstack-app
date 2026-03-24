package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}