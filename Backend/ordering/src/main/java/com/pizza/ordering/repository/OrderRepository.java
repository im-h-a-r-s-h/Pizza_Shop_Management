package com.pizza.ordering.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pizza.ordering.entity.OrderItem;

public interface OrderRepository extends JpaRepository<OrderItem, Long> {}
