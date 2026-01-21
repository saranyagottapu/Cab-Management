package com.example.demo.controller;

import java.net.ResponseCache;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class UserController {

    @Autowired
    UserRepository ur;

    @PostMapping("/register")
    ResponseEntity<String> m1(@RequestBody User user) {
        User eu = ur.findByEmail(user.getEmail());
        if (eu != null) {

            return ResponseEntity.status(HttpStatus.CONFLICT).body("email already exist");
        }
        ur.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body("registration successfull");
    }

    @PostMapping("/login")
    ResponseEntity<?> m2(@RequestBody User user) {
        User eu = ur.findByEmail(user.getEmail());
        if (eu == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("invalid email or password");
        }
        Map<String, String> response = new HashMap<>();
        response.put("role", eu.getRole());
        response.put("email", eu.getEmail());

        return ResponseEntity.ok(response);

    }

}
