package com.milinda.pos.controller;

import com.milinda.pos.dto.DishCreateRequest;
import com.milinda.pos.model.Dish;
import com.milinda.pos.service.DishService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dishes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DishController {
    
    private final DishService dishService;
    
    @GetMapping
    public ResponseEntity<List<Dish>> getAllDishes() {
        List<Dish> dishes = dishService.getAllDishes();
        return ResponseEntity.ok(dishes);
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<Dish>> getAvailableDishes() {
        List<Dish> dishes = dishService.getAvailableDishes();
        return ResponseEntity.ok(dishes);
    }
    
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Dish>> getDishesByCategory(@PathVariable String categoryId) {
        List<Dish> dishes = dishService.getDishesByCategory(categoryId);
        return ResponseEntity.ok(dishes);
    }
    
    @GetMapping("/category/{categoryId}/available")
    public ResponseEntity<List<Dish>> getAvailableDishesByCategory(@PathVariable String categoryId) {
        List<Dish> dishes = dishService.getAvailableDishesByCategory(categoryId);
        return ResponseEntity.ok(dishes);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Dish> getDishById(@PathVariable String id) {
        return dishService.getDishById(id)
                .map(dish -> ResponseEntity.ok(dish))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createDish(@Valid @RequestBody DishCreateRequest request) {
        try {
            Dish dish = new Dish();
            dish.setName(request.getName());
            dish.setDescription(request.getDescription());
            dish.setPrice(request.getPrice());
            dish.setCategoryId(request.getCategoryId());
            dish.setImage(request.getImage());
            dish.setVegetarian(request.isVegetarian());
            
            Dish savedDish = dishService.createDish(dish);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Dish created successfully");
            response.put("data", savedDish);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateDish(
            @PathVariable String id, 
            @Valid @RequestBody DishCreateRequest request) {
        try {
            Dish dishDetails = new Dish();
            dishDetails.setName(request.getName());
            dishDetails.setDescription(request.getDescription());
            dishDetails.setPrice(request.getPrice());
            dishDetails.setCategoryId(request.getCategoryId());
            dishDetails.setImage(request.getImage());
            dishDetails.setVegetarian(request.isVegetarian());
            
            Dish updatedDish = dishService.updateDish(id, dishDetails);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Dish updated successfully");
            response.put("data", updatedDish);
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteDish(@PathVariable String id) {
        try {
            dishService.deleteDish(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Dish deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
    }
    
    @PatchMapping("/{id}/toggle-availability")
    public ResponseEntity<Map<String, Object>> toggleDishAvailability(@PathVariable String id) {
        try {
            dishService.toggleDishAvailability(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Dish availability updated successfully");
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
    }
}
