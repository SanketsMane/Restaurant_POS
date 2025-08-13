package com.milinda.pos.controller;

import com.milinda.pos.model.Order;
import com.milinda.pos.repository.OrderRepository;
import com.milinda.pos.repository.TableRepository;
import com.milinda.pos.repository.CategoryRepository;
import com.milinda.pos.repository.DishRepository;
import com.milinda.pos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private TableRepository tableRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private DishRepository dishRepository;
    
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/metrics")
    public ResponseEntity<Map<String, Object>> getDashboardMetrics() {
        try {
            List<Order> allOrders = orderRepository.findAll();
            
            // Calculate total revenue
            double totalRevenue = allOrders.stream()
                .filter(order -> order.getBills() != null)
                .mapToDouble(order -> {
                    if (order.getBills().getTotalWithTax() > 0) {
                        return order.getBills().getTotalWithTax();
                    } else if (order.getBills().getTotal() > 0) {
                        return order.getBills().getTotal();
                    } else {
                        return 0.0;
                    }
                })
                .sum();

            // Count orders by status
            Map<String, Long> statusCounts = allOrders.stream()
                .collect(Collectors.groupingBy(
                    order -> order.getOrderStatus() != null ? order.getOrderStatus() : "Unknown",
                    Collectors.counting()
                ));

            // Count total customers (unique by customer name)
            long totalCustomers = allOrders.stream()
                .filter(order -> order.getCustomerDetails() != null && 
                               order.getCustomerDetails().getName() != null)
                .map(order -> order.getCustomerDetails().getName())
                .distinct()
                .count();

            // Count tables
            long totalTables = tableRepository.count();
            
            // Count categories and dishes
            long totalCategories = categoryRepository.count();
            long totalDishes = dishRepository.count();

            // Calculate recent orders (last 7 days)
            LocalDateTime weekAgo = LocalDateTime.now().minusDays(7);
            long recentOrders = allOrders.stream()
                .filter(order -> {
                    if (order.getOrderDate() == null) return false;
                    LocalDateTime orderDateTime = order.getOrderDate()
                        .toInstant()
                        .atZone(ZoneId.systemDefault())
                        .toLocalDateTime();
                    return orderDateTime.isAfter(weekAgo);
                })
                .count();

            // Build metrics response
            List<Map<String, Object>> metrics = Arrays.asList(
                createMetric("Total Revenue", String.format("₹%.2f", totalRevenue), "8%", "#025cca", true),
                createMetric("Total Orders", String.valueOf(allOrders.size()), "12%", "#02ca3a", true),
                createMetric("Total Customers", String.valueOf(totalCustomers), "5%", "#f6b100", true),
                createMetric("Active Tables", String.valueOf(totalTables), "3%", "#be3e3f", false)
            );

            Map<String, Object> response = new HashMap<>();
            response.put("metrics", metrics);
            response.put("statusCounts", statusCounts);
            response.put("totalOrders", allOrders.size());
            response.put("totalRevenue", totalRevenue);
            response.put("totalCustomers", totalCustomers);
            response.put("totalTables", totalTables);
            response.put("totalCategories", totalCategories);
            response.put("totalDishes", totalDishes);
            response.put("recentOrders", recentOrders);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to fetch dashboard metrics");
            errorResponse.put("message", e.getMessage());
            return ResponseEntity.status(500).body(errorResponse);
        }
    }

    @GetMapping("/recent-orders")
    public ResponseEntity<List<Order>> getRecentOrders(@RequestParam(defaultValue = "10") int limit) {
        try {
            List<Order> allOrders = orderRepository.findAll();
            
            // Sort by order date (most recent first) and limit
            List<Order> recentOrders = allOrders.stream()
                .sorted((a, b) -> {
                    if (a.getOrderDate() == null && b.getOrderDate() == null) return 0;
                    if (a.getOrderDate() == null) return 1;
                    if (b.getOrderDate() == null) return -1;
                    return b.getOrderDate().compareTo(a.getOrderDate());
                })
                .limit(limit)
                .collect(Collectors.toList());

            return ResponseEntity.ok(recentOrders);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(new ArrayList<>());
        }
    }

    private Map<String, Object> createMetric(String title, String value, String percentage, String color, boolean isIncrease) {
        Map<String, Object> metric = new HashMap<>();
        metric.put("title", title);
        metric.put("value", value);
        metric.put("percentage", percentage);
        metric.put("color", color);
        metric.put("isIncrease", isIncrease);
        return metric;
    }
}
