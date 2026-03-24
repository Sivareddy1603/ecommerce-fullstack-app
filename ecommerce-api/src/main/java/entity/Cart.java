//package com.sivareddy.ecommerceapi.entity;
//
//import jakarta.persistence.*;
//
//@Entity
//@Table(name = "cart")
//public class Cart {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private int quantity;
//
//    @ManyToOne
//    @JoinColumn(name = "product_id")
//    private Product product;
//
//    public Cart() {}
//
//    public Long getId() {
//        return id;
//    }
//
//    public int getQuantity() {
//        return quantity;
//    }
//
//    public void setQuantity(int quantity) {
//        this.quantity = quantity;
//    }
//
//    public Product getProduct() {
//        return product;
//    }
//
//    public void setProduct(Product product) {
//        this.product = product;
//    }
//}

package com.sivareddy.ecommerceapi.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "cart")
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int quantity;

    // Product in cart
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    // User who owns this cart
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public Cart() {}

    public Long getId() {
        return id;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}