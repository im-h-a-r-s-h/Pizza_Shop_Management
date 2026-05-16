package com.pizza.ordering.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;

import com.pizza.ordering.entity.Cart;
import com.pizza.ordering.service.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin
public class CartController {

    private final CartService service;

    public CartController(CartService service){
        this.service = service;
    }


    @PostMapping
    public Cart add(@RequestBody Cart cart){
        return service.addToCart(cart);
    }

    @GetMapping
    public List<Cart> get(){
        return service.getCart();
    }
}
