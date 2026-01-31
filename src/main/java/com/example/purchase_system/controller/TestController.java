package com.example.purchase_system.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {
    
    @GetMapping
    public Map<String, String> test() {
        return Map.of("status", "ok", "message", "API is working");
    }
    
    @GetMapping("/db")
    public Map<String, String> testDb() {
        try {
            // Test simple sans JOOQ
            return Map.of("status", "ok", "message", "DB connection test endpoint");
        } catch (Exception e) {
            return Map.of("status", "error", "message", e.getMessage());
        }
    }
}
