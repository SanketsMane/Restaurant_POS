package com.milinda.pos.service;

import com.milinda.pos.model.Dish;
import com.milinda.pos.repository.DishRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DishService {

    @Autowired
    private DishRepository dishRepository;

    public List<Dish> getAllDishes() {
        return dishRepository.findAll();
    }

    public List<Dish> getAvailableDishes() {
        return dishRepository.findByAvailableTrue();
    }

    public List<Dish> getDishesByCategory(String categoryId) {
        return dishRepository.findByCategoryId(categoryId);
    }

    public List<Dish> getAvailableDishesByCategory(String categoryId) {
        return dishRepository.findByCategoryIdAndAvailableTrue(categoryId);
    }

    public Optional<Dish> getDishById(String id) {
        return dishRepository.findById(id);
    }

    public Dish createDish(Dish dish) {
        return dishRepository.save(dish);
    }

    public Dish updateDish(String id, Dish dish) {
        dish.setId(id);
        return dishRepository.save(dish);
    }

    public void deleteDish(String id) {
        dishRepository.deleteById(id);
    }

    public List<Dish> searchDishes(String name) {
        return dishRepository.findByNameContainingIgnoreCase(name);
    }

    public Optional<Dish> toggleDishAvailability(String id) {
        Optional<Dish> dishOpt = dishRepository.findById(id);
        if (dishOpt.isPresent()) {
            Dish dish = dishOpt.get();
            dish.setAvailable(!dish.isAvailable());
            return Optional.of(dishRepository.save(dish));
        }
        return Optional.empty();
    }
}
