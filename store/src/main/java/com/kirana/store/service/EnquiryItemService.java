package com.kirana.store.service;

import com.kirana.store.dto.EnquiryItemRequest;
import com.kirana.store.model.EnquiryItem;

import java.util.List;

public interface EnquiryItemService {
    boolean addToCart(EnquiryItemRequest request);
    void removeFromCart(String id);
    void updateCartItem(EnquiryItemRequest request);
    List<EnquiryItem> getCart();
}
