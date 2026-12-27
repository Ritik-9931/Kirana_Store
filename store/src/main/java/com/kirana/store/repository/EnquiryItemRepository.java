package com.kirana.store.repository;

import com.kirana.store.model.EnquiryItem;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface EnquiryItemRepository extends MongoRepository<EnquiryItem, String> {
    Optional<EnquiryItem> findByProductId(String productId);
}
