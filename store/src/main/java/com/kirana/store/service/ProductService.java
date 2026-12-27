package com.kirana.store.service;

import com.kirana.store.dto.ProductRequest;
import com.kirana.store.dto.ProductResponse;

import java.util.List;

public interface ProductService {
    ProductResponse createProduct(ProductRequest request);
    ProductResponse getProduct(String name);
    ProductResponse updateProductPrize(ProductRequest request, double newPrize);
    boolean deleteProduct(String name);
    boolean deactivateProduct(String name);
    boolean activateProduct(String name);

    List<ProductResponse> getAllProducts();
}
