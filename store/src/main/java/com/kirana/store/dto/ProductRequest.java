package com.kirana.store.dto;

import com.kirana.store.model.Type;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class ProductRequest {

    private String name;

    private double price;

    private Type type;

    private double totalQuantity;
}
