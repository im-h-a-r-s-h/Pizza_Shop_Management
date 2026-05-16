package com.pizza.ordering.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pizza.ordering.entity.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {}
