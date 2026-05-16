package com.pizza.ordering.service;

import java.util.List;
import com.pizza.ordering.entity.Cart;

public interface CartService {
    Cart addToCart(Cart cart);
    List<Cart> getCart();
    void delete(Long id);
}
