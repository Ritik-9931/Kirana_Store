package com.kirana.store.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Getter
@Setter
@Document(collection = "revoked_tokens")
public class RevokedToken {

    @Id
    private String id;

    private String tokenHash;

    // MongoDB automatically deletes this document
    // after the token expiration time.
    @Indexed(expireAfter = "0s")
    private Instant expiresAt;
}
