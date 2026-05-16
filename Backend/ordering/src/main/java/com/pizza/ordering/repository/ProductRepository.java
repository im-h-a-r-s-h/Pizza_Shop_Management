package com.pizza.ordering.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pizza.ordering.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
