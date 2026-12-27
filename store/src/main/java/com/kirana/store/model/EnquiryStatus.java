package com.kirana.store.model;

public enum EnquiryStatus {
    PENDING,
    CONTACTED,
    COMPLETED,
    CANCELLED;

    public String getName(){
        return this.name();
    }
}