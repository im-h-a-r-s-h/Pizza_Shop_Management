package com.pizza.ordering.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.pizza.ordering.entity.Product;
import com.pizza.ordering.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping
    public List<Product> getAll() {
        return service.getAllProducts();
    }

    @PostMapping
    public Product add(@RequestBody Product product) {
        return service.addProduct(product);
    }
}