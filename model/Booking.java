package com.example.demo.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity

public class Booking {
    @Id
    @GeneratedValue(strategy = (GenerationType.IDENTITY))
    private long id;
    @Column
    String cabType;
    String driverName;
    String dropLocation;
    String empName;
    String hrEmail;
    String pickup;
    String pickupTime;
    String status;
    boolean completed = false;
    int durationMin = 2;
    @Column(name = "created_at")
    LocalDateTime createdAt = LocalDateTime.now();

    String duration;
    String bookingDate;
    String driverEmail;

    public void setEmpName(String en) {
        this.empName = en;
    }

    public void setDriverName(String dn) {
        this.driverName = dn;
    }

    public void setCabType(String ct) {
        this.cabType = ct;
    }

    public void setDropLocation(String dl) {
        this.dropLocation = dl;
    }

    public void setHrEmail(String he) {
        this.hrEmail = he;
    }

    public void setPickup(String p) {
        this.pickup = p;
    }

    public void setPickupTime(String pt) {
        this.pickupTime = pt;
    }

    public void setStatus(String s) {
        this.status = s;
    }

    public void setDuration(String d) {
        this.duration = d;
    }

    public String getEmpName() {
        return this.empName;
    }

    public String getDriverName() {
        return this.driverName;
    }

    public String getCabType() {
        return this.cabType;
    }

    public String getDropLocation() {
        return this.dropLocation;
    }

    public String getHrEmail() {
        return this.hrEmail;
    }

    public String getPickup() {
        return this.pickup;
    }

    public String getPickupTime() {
        return this.pickupTime;
    }

    public String getStatus() {
        return this.status;
    }

    public void setBookingDate(String bd) {
        this.bookingDate = bd;
    }

    public void setDriverEmail(String de) {
        this.driverEmail = de;
    }

}
