package com.kirana.store.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class ProductResponse {
    private String id;

    private String name;

    private double price;

    private boolean isAvailable;

    private String type;

    private double totalQuantity;
}
