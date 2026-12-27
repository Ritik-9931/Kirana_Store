package com.kirana.store.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Document(collection = "product")
public class Product {

    @Id
    private String id;

    private String name;

    private double price;

    private boolean isAvailable;

    private Type type;

    private double totalQuantity;
}