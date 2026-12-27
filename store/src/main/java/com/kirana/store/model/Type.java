package com.kirana.store.model;

public enum Type {
    GROCERY,
    OILS_AND_GHEE,
    SPICES,
    SNACKS,
    PACKAGED_FOODS,
    SAUCES_AND_SPREADS,
    BEVERAGES,
    DAIRY_AND_BAKERY,
    DRY_FRUITS,
    PERSONAL_CARE,
    HOUSEHOLD,
    BABY_AND_HYGIENE,
    POOJA_AND_UTILITIES;

    public String getName(){
        return this.name();
    }
}
