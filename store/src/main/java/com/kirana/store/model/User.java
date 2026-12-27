package com.kirana.store.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Getter
@Setter
@Document(collection = "users")
public class User {
    @Id
    private String id;

    private String username;

    private String password;

    private Role role;

    private Status status;

    private String mobile;

    private List<EnquiryItem> cart;

    private List<Order> orders;
}
