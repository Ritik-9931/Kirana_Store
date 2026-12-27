package com.kirana.store.repository;

import com.kirana.store.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;


public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByMobile(String mobile);

    boolean existsByMobile(String mobile);
}
