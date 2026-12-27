package com.kirana.store.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EnquiryItem {

    private String productId;

    private String productName;

    private double quantity;

    private double price;

    private double subtotal;
}