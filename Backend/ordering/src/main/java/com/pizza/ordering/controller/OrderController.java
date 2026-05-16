package com.pizza.ordering.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;

import com.pizza.ordering.entity.OrderItem;
import com.pizza.ordering.service.OrderService;

@RestController
@RequestMapping("/api/order")
@CrossOrigin
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping("/place")
    public String place() {
        return service.placeOrder();
    }

    @GetMapping("/history")
    public List<OrderItem> history() {
        return service.getOrders();
    }
}
