package com.kirana.store.service.Impl;

import com.kirana.store.dto.ProductRequest;
import com.kirana.store.dto.ProductResponse;
import com.kirana.store.model.Product;
import com.kirana.store.repository.ProductRepository;
import com.kirana.store.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceImpl implements ProductService {
    @Autowired
    private ProductRepository productRepository;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ProductResponse createProduct(ProductRequest request) {

        Optional<Product> existsProduct = productRepository.findByName(request.getName());
        if (existsProduct.isPresent()){
            throw new RuntimeException("Product already created with name: " + request.getName());
        }

        Product product = new Product();
        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setAvailable(true);
        product.setType(request.getType());
        product.setTotalQuantity(request.getTotalQuantity());

        Product savedProduct = productRepository.save(product);

        ProductResponse response = new ProductResponse();
        response.setId(savedProduct.getId());
        response.setAvailable(savedProduct.isAvailable());
        response.setPrice(savedProduct.getPrice());
        response.setName(savedProduct.getName());
        response.setType(savedProduct.getType().getName());
        response.setTotalQuantity(savedProduct.getTotalQuantity());

        return response;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ProductResponse getProduct(String name) {
        Product product = productRepository.findByName(name).orElseThrow(
                () -> new RuntimeException("Product not found!")
        );

        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setPrice(product.getPrice());
        response.setAvailable(product.isAvailable());
        response.setType(product.getType().getName());
        response.setTotalQuantity(product.getTotalQuantity());

        return response;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ProductResponse updateProductPrize(ProductRequest request, double newPrize) {
        Product product = productRepository.findByName(request.getName()).orElseThrow(
                () -> new RuntimeException("Product not found!")
        );

        product.setPrice(newPrize);
        Product savedProduct = productRepository.save(product);

        ProductResponse response = new ProductResponse();
        response.setId(savedProduct.getId());
        response.setName(savedProduct.getName());
        response.setPrice(savedProduct.getPrice());
        response.setAvailable(savedProduct.isAvailable());
        response.setType(savedProduct.getType().getName());
        response.setTotalQuantity(savedProduct.getTotalQuantity());

        return response;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public boolean deleteProduct(String name) {
        Product product = productRepository.findByName(name).orElseThrow(
                () -> new RuntimeException("Product not found or Already deleted")
        );

        productRepository.delete(product);
        return true;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public boolean deactivateProduct(String name) {
        Product product = productRepository.findByName(name).orElseThrow(
                () -> new RuntimeException("Product not found or Deleted")
        );

        if (!product.isAvailable()) {
            throw new RuntimeException("Product already deactivated!");
        }

        product.setAvailable(false);
        productRepository.save(product);
        return true;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public boolean activateProduct(String name) {
        Product product = productRepository.findByName(name).orElseThrow(
                () -> new RuntimeException("Product not found or Deleted")
        );

        if (product.isAvailable()) {
            throw new RuntimeException("Product already activated!");
        }

        product.setAvailable(true);
        productRepository.save(product);
        return true;
    }

    @Override
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(product -> {
                    ProductResponse response = new ProductResponse();
                    response.setId(product.getId());
                    response.setName(product.getName());
                    response.setPrice(product.getPrice());
                    response.setAvailable(product.isAvailable());
                    response.setType(product.getType().getName());
                    response.setTotalQuantity(product.getTotalQuantity());
                    return response;
                })
                .toList();
    }
}