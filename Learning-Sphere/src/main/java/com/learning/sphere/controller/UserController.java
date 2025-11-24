package com.learning.sphere.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController("user")
public class UserController {
    @GetMapping("/test")
    String testing()
    {
        System.out.println("test");
        return "test";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user)
    {
        System.out.println("login");
        return "login";

    }
}
}
