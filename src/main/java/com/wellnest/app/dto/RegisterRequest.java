package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Setter
@Getter
public class RegisterRequest {

    private String name;
    private String email;
    private String password;
    private String role;
    
    // Trainer-specific fields (optional, only used when role is TRAINER)
    private String phone;
    private List<String> specialties;
    private Integer experience;
    private String location;
    private List<String> availability;
    private String bio;

    public RegisterRequest(){}
}
