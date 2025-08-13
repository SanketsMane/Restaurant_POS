package com.milinda.pos.repository;

import com.milinda.pos.model.Category;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoryRepository extends MongoRepository<Category, String> {
    List<Category> findByActiveTrue();
    List<Category> findByNameContainingIgnoreCase(String name);
}
