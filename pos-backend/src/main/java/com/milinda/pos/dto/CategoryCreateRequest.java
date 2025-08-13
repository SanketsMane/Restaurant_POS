package com.milinda.pos.dto;

import lombok.Data;

@Data
public class CategoryCreateRequest {
    private String name;
    private String description;
    private String imageUrl;
    private String icon; // Added missing field
    private boolean active = true;
}
