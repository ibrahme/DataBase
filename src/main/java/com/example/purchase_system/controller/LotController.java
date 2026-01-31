package com.example.purchase_system.controller;

import org.jooq.DSLContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/lots")
public class LotController {

    @Autowired
    private DSLContext dsl;

    @GetMapping
    public List<Map<String, Object>> getAllLots() {
        try {
            // Utilisez une requête SQL directe
            return dsl.fetch("SELECT * FROM purchase.lot").intoMaps();
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Database error: " + e.getMessage(), e);
        }
    }

    @GetMapping("/search")
    public Map<String, Object> getLotByParams(
            @RequestParam String lotName,
            @RequestParam String customerCode) {
        List<Map<String, Object>> result = dsl.fetch(
            "SELECT * FROM purchase.lot WHERE lot_name = ? AND customer_code = ?", 
            lotName, customerCode
        ).intoMaps();
        
        return result.isEmpty() ? null : result.get(0);
    }

    @GetMapping("/by-customer/{customerCode}")
    public List<Map<String, Object>> getLotsByCustomer(@PathVariable String customerCode) {
        return dsl.fetch(
            "SELECT * FROM purchase.lot WHERE customer_code = ?", 
            customerCode
        ).intoMaps();
    }

    @PostMapping
    public String createLot(@RequestBody Map<String, Object> lot) {
        dsl.execute(
            "INSERT INTO purchase.lot (lot_name, customer_code, price, currency_code, nds_rate, place_delivery, date_delivery) VALUES (?, ?, ?, ?, ?, ?, ?)",
            lot.get("lotName"),
            lot.get("customerCode"),
            lot.get("price"),
            lot.get("currencyCode"),
            lot.get("ndsRate"),
            lot.get("placeDelivery"),
            lot.get("dateDelivery")
        );
        return "Lot created successfully";
    }

    @PutMapping
    public String updateLot(@RequestBody Map<String, Object> lot) {
        int updated = dsl.execute(
            "UPDATE purchase.lot SET price = ?, currency_code = ?, nds_rate = ?, place_delivery = ?, date_delivery = ? WHERE lot_name = ? AND customer_code = ?",
            lot.get("price"),
            lot.get("currencyCode"),
            lot.get("ndsRate"),
            lot.get("placeDelivery"),
            lot.get("dateDelivery"),
            lot.get("lotName"),
            lot.get("customerCode")
        );
        
        return updated > 0 ? "Lot updated successfully" : "Lot not found";
    }

    @DeleteMapping
    public String deleteLot(
            @RequestParam String lotName,
            @RequestParam String customerCode) {
        int deleted = dsl.execute(
            "DELETE FROM purchase.lot WHERE lot_name = ? AND customer_code = ?",
            lotName, customerCode
        );
        
        return deleted > 0 ? "Lot deleted successfully" : "Lot not found";
    }
}
