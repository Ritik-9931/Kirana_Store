package com.kirana.store.service.Impl;

import com.kirana.store.dto.EnquiryItemRequest;
import com.kirana.store.model.EnquiryItem;
import com.kirana.store.model.Product;
import com.kirana.store.model.User;
import com.kirana.store.repository.EnquiryItemRepository;
import com.kirana.store.repository.ProductRepository;
import com.kirana.store.repository.UserRepository;
import com.kirana.store.service.EnquiryItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class EnquiryItemServiceImpl implements EnquiryItemService {

    @Autowired
    private EnquiryItemRepository enquiryItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        String mobile = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByMobile(mobile)
                .orElseThrow(
                        () -> new RuntimeException("User not found")
                );
    }

    @Override
    public boolean addToCart(EnquiryItemRequest request) {

        User user = getCurrentUser();

        Product product = productRepository.findById(request.getProductId()).orElseThrow(
                () -> new RuntimeException("Product not found!")
        );

        if (!product.isAvailable()) {
            throw new RuntimeException("Product is unavailable!");
        }

        if (request.getQuantity() < 1 ||
                request.getQuantity() > product.getTotalQuantity()) {
            throw new RuntimeException("Invalid quantity!");
        }

        List<EnquiryItem> cart = user.getCart();

        if (cart == null){
            cart = new ArrayList<>();
        }

        Optional<EnquiryItem> existingItem = cart.stream()
                .filter(item -> item.getProductId()
                        .equals(product.getId()))
                .findFirst();

        if(existingItem.isPresent()) {

            EnquiryItem item = existingItem.get();

            double newQuantity = item.getQuantity() + request.getQuantity();

            if (newQuantity > product.getTotalQuantity()) {
                throw new RuntimeException("Insufficient stock!");
            }

            item.setQuantity(newQuantity);
            item.setPrice(product.getPrice());
            item.setSubtotal(newQuantity * product.getPrice());
        } else {
            EnquiryItem enquiryItem = new EnquiryItem();

            enquiryItem.setProductId(product.getId());
            enquiryItem.setProductName(product.getName());
            enquiryItem.setQuantity(request.getQuantity());
            enquiryItem.setPrice(product.getPrice());
            enquiryItem.setSubtotal(
                    request.getQuantity() * product.getPrice()
            );

            cart.add(enquiryItem);
        }

        user.setCart(cart);
        userRepository.save(user);
        return true;
    }

    @Override
    public void removeFromCart(String id) {
        User user = getCurrentUser();

        List<EnquiryItem> cart = user.getCart();

        if (cart == null || cart.isEmpty()) {
            throw new RuntimeException("Cart is empty!");
        }

        boolean removed = cart.removeIf(
                item -> item.getProductId().equals(id)
        );

        if(!removed){
            throw new RuntimeException("Cart item not found!");
        }

        user.setCart(cart);
        userRepository.save(user);
    }

    @Override
    public void updateCartItem(EnquiryItemRequest request) {
        User user = getCurrentUser();

        Product product = productRepository.findById(request.getProductId()).orElseThrow(
                () -> new RuntimeException("Product not found!")
        );

        if (!product.isAvailable()) {
            throw new RuntimeException("Product is unavailable!");
        }

        if (request.getQuantity() < 1 || request.getQuantity() > product.getTotalQuantity()) {
            throw new RuntimeException("Invalid quantitiy!");
        }

        List<EnquiryItem> cart = user.getCart();

        if (cart == null) {
            throw new RuntimeException("Cart is empty!");
        }

        EnquiryItem item = cart.stream()
                .filter(cartItem -> cartItem.getProductId()
                        .equals(product.getId()))
                .findFirst()
                .orElseThrow(
                        () -> new RuntimeException("cart item not found!")
                );
        item.setQuantity(request.getQuantity());
        item.setPrice(product.getPrice());
        item.setSubtotal(request.getQuantity() * product.getPrice());

        user.setCart(cart);
        userRepository.save(user);
    }

    @Override
    public List<EnquiryItem> getCart() {
        User user = getCurrentUser();
        return user.getCart();
    }
}
