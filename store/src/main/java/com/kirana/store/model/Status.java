package com.kirana.store.model;

public enum Status {
    BLOCKED,
    ACTIVE;

    public String getName(){
        return this.name();
    }
}
