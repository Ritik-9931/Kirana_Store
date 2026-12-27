package com.kirana.store.controller;

import com.kirana.store.dto.ApiResponse;
import com.kirana.store.dto.ProductRequest;
import com.kirana.store.dto.ProductResponse;
import com.kirana.store.service.Impl.ProductServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/product")
@RequiredArgsConstructor
public class ProductController {
    @Autowired
    private ProductServiceImpl productService;

    @PostMapping("/create")
    public ApiResponse<ProductResponse> createProduct(@RequestBody ProductRequest request) {
        ProductResponse response = productService.createProduct(request);
        return new ApiResponse<>(true, "Product Created Successfully!", response);
    }

    @GetMapping("/{name}")
    public ApiResponse<ProductResponse> getProduct(@PathVariable String name) {
        ProductResponse response = productService.getProduct(name);
        return new ApiResponse<>(true, "Retrieved product", response);
    }

    @PutMapping("/updateProduct")
    public ApiResponse<ProductResponse> updateProductPrize(@RequestBody ProductRequest request, @RequestParam double newPrize) {
        ProductResponse response = productService.updateProductPrize(request, newPrize);
        return new ApiResponse<>(true, "Update Product Successfully!",response);
    }

    @DeleteMapping("/delete")
    public ApiResponse<Boolean> deleteProduct(@RequestParam String name) {
        boolean response = productService.deleteProduct(name);
        return new ApiResponse<>(true, "Delete Product Successfully!", response);
    }

    @PutMapping("/deactivate")
    public ApiResponse<Boolean> deactivateProduct(@RequestParam String name) {
        boolean response = productService.deactivateProduct(name);
        return new ApiResponse<>(true, "Deactivate Product Successfully!",response);
    }

    @PutMapping("/activate")
    public ApiResponse<Boolean> activateProduct(@RequestParam String name) {
        boolean response = productService.activateProduct(name);
        return new ApiResponse<>(true, "Deactivate Product Successfully!",response);
    }

    @GetMapping("/getAll")
    public ApiResponse<List<ProductResponse>> getAllProduct() {
        List<ProductResponse> responses = productService.getAllProducts();
        return new ApiResponse<>(true, "Retrieve all Products", responses);
    }
}
