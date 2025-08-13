package com.milinda.pos.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "dishes")
public class Dish {
    @Id
    private String id;
    private String name;
    private String description;
    private double price;
    private String categoryId;
    private String imageUrl;
    private String image; // Added missing field
    private boolean available = true;
    private boolean vegetarian = false; // Added missing field

    // Constructors
    public Dish() {}

    public Dish(String name, String description, double price, String categoryId) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.categoryId = categoryId;
    }
}
