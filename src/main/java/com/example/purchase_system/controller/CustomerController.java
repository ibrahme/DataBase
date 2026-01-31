package com.example.purchase_system.controller;

import org.jooq.DSLContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private DSLContext dsl;

    @GetMapping
    public List<Map<String, Object>> getAllCustomers() {
        try {
            // Utilisez une requête SQL directe
            return dsl.fetch("SELECT * FROM purchase.customer").intoMaps();
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Database error: " + e.getMessage(), e);
        }
    }

    @GetMapping("/{code}")
    public Map<String, Object> getCustomerByCode(@PathVariable String code) {
        List<Map<String, Object>> result = dsl.fetch(
            "SELECT * FROM purchase.customer WHERE customer_code = ?", 
            code
        ).intoMaps();
        
        return result.isEmpty() ? null : result.get(0);
    }

    @PostMapping
    public String createCustomer(@RequestBody Map<String, Object> customer) {
        dsl.execute(
            "INSERT INTO purchase.customer (customer_code, customer_name, customer_inn, customer_kpp, customer_legal_address, customer_postal_address, customer_email, customer_code_main, is_organization, is_person) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            customer.get("customerCode"),
            customer.get("customerName"),
            customer.get("customerInn"),
            customer.get("customerKpp"),
            customer.get("customerLegalAddress"),
            customer.get("customerPostalAddress"),
            customer.get("customerEmail"),
            customer.get("customerCodeMain"),
            customer.get("isOrganization"),
            customer.get("isPerson")
        );
        return "Customer created";
    }
}
