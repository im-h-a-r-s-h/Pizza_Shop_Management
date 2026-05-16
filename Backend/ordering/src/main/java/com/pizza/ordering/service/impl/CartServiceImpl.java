package com.pizza.ordering.service.impl;

import java.util.List;
import org.springframework.stereotype.Service;

import com.pizza.ordering.entity.Cart;
import com.pizza.ordering.repository.CartRepository;

@Service
public class CartServiceImpl implements com.pizza.ordering.service.CartService {

    private final CartRepository repo;


    public CartServiceImpl(CartRepository repo){
        this.repo = repo;
    }

    public Cart addToCart(Cart cart){

        List<Cart> existing = repo.findAll();

        for(Cart c : existing){
            if(c.getProductId().equals(cart.getProductId())){
                c.setQuantity(c.getQuantity() + cart.getQuantity());
                return repo.save(c);
            }
        }

        return repo.save(cart);
    }

    public List<Cart> getCart(){
        return repo.findAll();
    }

    public void clearCart(){
        repo.deleteAll();
    }


    @Override
    public void delete(Long id){
        if(id == null) return;
        repo.deleteById(id);
    }
}


