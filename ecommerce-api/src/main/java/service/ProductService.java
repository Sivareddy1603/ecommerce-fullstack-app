package com.sivareddy.ecommerceapi.service;

import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import com.sivareddy.ecommerceapi.exception.ProductNotFoundException;
import com.sivareddy.ecommerceapi.dto.ProductResponseDTO;
import com.sivareddy.ecommerceapi.dto.ProductDTO;
import com.sivareddy.ecommerceapi.entity.Product;
import com.sivareddy.ecommerceapi.repository.ProductRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.sivareddy.ecommerceapi.repository.CategoryRepository;
import com.sivareddy.ecommerceapi.entity.Category;

import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import java.io.IOException;

import java.util.List;

@Service
public class ProductService {

    private static final Logger logger =
            LoggerFactory.getLogger(ProductService.class);

    private final String uploadDir = "uploads/";

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ModelMapper modelMapper;

    /* Get all products (without pagination) */
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    /* Get products with pagination */
    public Page<Product> getProducts(Pageable pageable) {

        logger.info("Fetching all products");

        return productRepository.findAll(pageable);
    }

    /* Get products by category */
    public Page<Product> getProductsByCategory(Long categoryId, Pageable pageable) {

        logger.info("Fetching products by category id: {}", categoryId);

        return productRepository.findByCategoryId(categoryId, pageable);
    }

    /* Get product by ID */
    public Product getProductById(Long id) {

        logger.info("Fetching product with id: {}", id);

        return productRepository.findById(id)
                .orElseThrow(() ->
                        new ProductNotFoundException("Product not found with id " + id));
    }

    /* Create product */
    public ProductResponseDTO saveProduct(ProductDTO dto) {

        logger.info("Saving new product: {}", dto.getName());

        Product product = modelMapper.map(dto, Product.class);

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        product.setCategory(category);

        Product savedProduct = productRepository.save(product);

        return modelMapper.map(savedProduct, ProductResponseDTO.class);
    }

    /* Upload product image */
    public String uploadProductImage(MultipartFile file) {

        try {

            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

            Path filePath = Paths.get(uploadDir + fileName);

            Files.copy(file.getInputStream(), filePath);

            String imageUrl = "http://localhost:8080/uploads/" + fileName;

            logger.info("Image uploaded successfully: {}", imageUrl);

            return imageUrl;

        } catch (IOException e) {

            logger.error("Image upload failed", e);

            throw new RuntimeException("Image upload failed");
        }
    }

    /* Update product */
    public Product updateProduct(Long id, Product productDetails) {

        logger.info("Updating product id: {}", id);

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ProductNotFoundException("Product not found with id " + id));

        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setQuantity(productDetails.getQuantity());
        product.setImageUrl(productDetails.getImageUrl());

        if (productDetails.getCategory() != null) {
            product.setCategory(productDetails.getCategory());
        }

        return productRepository.save(product);
    }

    /* Delete product (SAFE DELETE) */
    public void deleteProduct(Long id) {

        logger.info("Deleting product with id: {}", id);

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                        new ProductNotFoundException("Product not found with id " + id));

        try {

            productRepository.delete(product);

        } catch (Exception e) {

            logger.error("Delete failed because product is used in orders");

            throw new RuntimeException(
                    "Product cannot be deleted because it exists in orders"
            );
        }
    }

    /* Search products */
    public List<Product> searchProducts(String name) {

        logger.info("Searching products with name: {}", name);

        return productRepository.findByNameContainingIgnoreCase(name);
    }
}