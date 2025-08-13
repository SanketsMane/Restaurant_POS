package com.milinda.pos.dto;

import lombok.Data;

@Data
public class DishCreateRequest {
    private String name;
    private String description;
    private double price;
    private String categoryId;
    private String imageUrl;
    private String image; // Added missing field
    private boolean available = true;
    private boolean vegetarian = false; // Added missing field
}
