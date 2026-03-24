package com.sivareddy.ecommerceapi.repository;

import com.sivareddy.ecommerceapi.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Find user using email from JWT token
    Optional<User> findByEmail(String email);

}