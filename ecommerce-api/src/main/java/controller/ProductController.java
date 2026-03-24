package com.sivareddy.ecommerceapi.controller;

import jakarta.validation.Valid;
import com.sivareddy.ecommerceapi.response.ApiResponse;
import com.sivareddy.ecommerceapi.dto.ProductResponseDTO;
import com.sivareddy.ecommerceapi.dto.ProductDTO;
import com.sivareddy.ecommerceapi.entity.Product;
import com.sivareddy.ecommerceapi.service.ProductService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    /* Get all products (pagination) */
    @GetMapping
    public ApiResponse<Page<Product>> getAllProducts(Pageable pageable) {

        Page<Product> products = productService.getProducts(pageable);

        return new ApiResponse<>(true, "Products fetched successfully", products);
    }

    /* Get products by category */
    @GetMapping("/category/{categoryId}")
    public ApiResponse<Page<Product>> getProductsByCategory(
            @PathVariable Long categoryId,
            Pageable pageable) {

        Page<Product> products = productService.getProductsByCategory(categoryId, pageable);

        return new ApiResponse<>(true, "Category products fetched successfully", products);
    }

    /* Create product */
    @PostMapping
    public ProductResponseDTO createProduct(@Valid @RequestBody ProductDTO productDTO){
        return productService.saveProduct(productDTO);
    }

    /* NEW: Upload product image */
    @PostMapping("/upload-image")
    public ApiResponse<String> uploadProductImage(
            @RequestParam("file") MultipartFile file) {

        String imageUrl = productService.uploadProductImage(file);

        return new ApiResponse<>(true, "Image uploaded successfully", imageUrl);
    }

    /* Get product by ID */
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    /* Search products */
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String name) {
        return productService.searchProducts(name);
    }

    /* Update product */
    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable Long id,
                                 @RequestBody Product productDetails) {
        return productService.updateProduct(id, productDetails);
    }

    /* Delete product */
    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteProduct(@PathVariable Long id) {

        productService.deleteProduct(id);

        return new ApiResponse<>(true, "Product deleted successfully", null);
    }
}