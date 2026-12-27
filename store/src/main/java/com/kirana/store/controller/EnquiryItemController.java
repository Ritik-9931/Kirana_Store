package com.kirana.store.controller;

import com.kirana.store.dto.ApiResponse;
import com.kirana.store.dto.EnquiryItemRequest;
import com.kirana.store.model.EnquiryItem;
import com.kirana.store.service.EnquiryItemService;

import com.kirana.store.service.Impl.EnquiryItemServiceImpl;
import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class EnquiryItemController {

    @Autowired
    private EnquiryItemServiceImpl enquiryItemService;

    // Add product to cart
    @PostMapping("/add")
    public ApiResponse<Boolean> addToCart(@RequestBody EnquiryItemRequest request) {
        boolean res = enquiryItemService.addToCart(request);

        return new ApiResponse<>(true, "Item add to Cart Successfully!", res);
    }

    // Get current user's cart
    @GetMapping
    public ApiResponse<List<EnquiryItem>> getCart() {
        List<EnquiryItem> res = enquiryItemService.getCart();
        return new ApiResponse<>(true, "Retrive Cart Successfully!", res);
    }

    // Update cart quantity
    @PutMapping("/update")
    public ApiResponse<Void> updateCart(@RequestBody EnquiryItemRequest request) {
        enquiryItemService.updateCartItem(request);

        return new ApiResponse<>(true, "Cart Update Successfully!", null);
    }

    // Remove product from cart
    @DeleteMapping("/remove/{productId}")
    public ApiResponse<Boolean> removeFromCart(@PathVariable String productId) {

        enquiryItemService.removeFromCart(productId);

        return new ApiResponse<>(true, "Product removed from cart!", true);
    }
}