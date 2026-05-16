package com.pizza.ordering.service;

import java.util.List;
import com.pizza.ordering.entity.Product;

public interface ProductService {
    Product addProduct(Product product);
    List<Product> getAllProducts();
}
