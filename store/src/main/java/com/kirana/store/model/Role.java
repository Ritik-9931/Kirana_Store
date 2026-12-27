package com.kirana.store.model;

public enum Role {
    USER,
    ADMIN;

    public String getName(){
        return this.name();
    }
}
