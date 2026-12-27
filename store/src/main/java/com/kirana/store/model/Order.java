package com.kirana.store.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "order")
public class Order {

    @Id
    private String id;

    private String customerName;

    private String customerMobile;

    private String message;

    private List<EnquiryItem> items;

    private double totalAmount;

    private EnquiryStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
