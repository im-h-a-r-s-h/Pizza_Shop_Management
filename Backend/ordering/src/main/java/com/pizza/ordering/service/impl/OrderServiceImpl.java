package com.pizza.ordering.service.impl;

import java.util.List;
import org.springframework.stereotype.Service;

import com.pizza.ordering.entity.*;
import com.pizza.ordering.repository.*;

@Service
public class OrderServiceImpl implements com.pizza.ordering.service.OrderService {

    private final CartRepository cartRepo;
    private final ProductRepository productRepo;
    private final OrderRepository orderRepo;

    public OrderServiceImpl(CartRepository c, ProductRepository p, OrderRepository o) {
        this.cartRepo = c;
        this.productRepo = p;
        this.orderRepo = o;
    }

    @org.springframework.transaction.annotation.Transactional
    public String placeOrder() {

        List<Cart> cartItems = cartRepo.findAll();

        for (Cart item : cartItems) {

            if (item.getProductId() == null || item.getQuantity() <= 0) {
                continue;
            }

            Product product = productRepo.findById(item.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("Product not found: " + item.getProductId()));

            if (product.getStock() < item.getQuantity()) {
                throw new IllegalStateException("Insufficient stock for productId=" + item.getProductId());
            }

            product.setStock(product.getStock() - item.getQuantity());
            productRepo.save(product);

            OrderItem order = new OrderItem();
            order.setProductId(item.getProductId());
            order.setQuantity(item.getQuantity());
            order.setPrice(product.getPrice());

            orderRepo.save(order);
        }

        cartRepo.deleteAll();
        return "ORDER PLACED";
    }

    public List<OrderItem> getOrders() {
        return orderRepo.findAll();
    }
}
