package com.pizza.ordering.service;

import java.util.List;
import com.pizza.ordering.entity.OrderItem;

public interface OrderService {
    String placeOrder();
    List<OrderItem> getOrders();
}
