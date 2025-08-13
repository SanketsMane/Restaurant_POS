package com.milinda.pos.repository;

import com.milinda.pos.model.Dish;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DishRepository extends MongoRepository<Dish, String> {
    List<Dish> findByAvailableTrue();
    List<Dish> findByCategoryId(String categoryId);
    List<Dish> findByNameContainingIgnoreCase(String name);
    List<Dish> findByCategoryIdAndAvailableTrue(String categoryId);
}
