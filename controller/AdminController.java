package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Driver;
import com.example.demo.repository.DriverRepository;

@RestController
@RequestMapping("/api/adn")
@CrossOrigin(origins = "http://localhost:5173")

public class AdminController {
    @Autowired
    DriverRepository dr;

    @PostMapping("/driver")
    public ResponseEntity<String> addDriver(@RequestBody Driver driver) {
        driver.setAvailable(true);
        dr.save(driver);
        return ResponseEntity.status(HttpStatus.CREATED).body("Driver added successfully!");
    }

    @GetMapping("/drivers")
    public List<Driver> getAllDrivers() {
        return dr.findAll();
    }

}
