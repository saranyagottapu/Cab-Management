package com.example.demo.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Booking;
import com.example.demo.model.Driver;
import com.example.demo.repository.BookingRepository;
import com.example.demo.repository.DriverRepository;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/hr")
public class HrController {
    @Autowired
    DriverRepository dry;
    @Autowired
    BookingRepository br;

    @PostMapping("/book/{Hremail}")
    public ResponseEntity<String> bookCab(@PathVariable("Hremail") String hrEmail, @RequestBody Booking booking) {
        booking.setBookingDate(LocalDate.now().toString());
        booking.setStatus("Booked");
        booking.setHrEmail(hrEmail);

        List<Driver> drivers = dry.findByCabTypeAndAvailable(booking.getCabType(), true);
        if (!drivers.isEmpty()) {
            Driver ad = drivers.get(0);
            booking.setDriverEmail(ad.getEmail());
            booking.setStatus("ASSIGNED");

            ad.setAvailable(false);
            dry.save(ad);
        }

        br.save(booking);
        return ResponseEntity.status(HttpStatus.OK).body("Cab booked successfully");
    }

    @GetMapping("/mybookings/{Hremail}")
    public List<Booking> getHrBookings(@PathVariable String Hremail) {
        return br.findByHrEmail(Hremail);
        // return br.findByHrEmailOrderByCreatedAtDesc(Hremail);
    }

}
