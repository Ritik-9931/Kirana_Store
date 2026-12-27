package com.kirana.store.repository;

import com.kirana.store.model.RevokedToken;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RevokedTokenRepository
        extends MongoRepository<RevokedToken, String> {

    boolean existsByTokenHash(String tokenHash);
}
