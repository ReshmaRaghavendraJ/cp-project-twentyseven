package com.example.parttime.Controller;

import com.example.parttime.Entity.Userprofiles;
import com.example.parttime.Repositories.UserRepo;
import com.example.parttime.Repositories.UserprofilesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@CrossOrigin("*")

public class UserprofilesController
{
    @Autowired
    UserprofilesRepo userprofilesRepo;

    @Autowired
    UserRepo userRepo;

    /* Add User Profile Details */
    @PostMapping("/adduserprofile/{userid}")
    public ResponseEntity<?> adduserprofile(@PathVariable Integer userid, @RequestBody Userprofiles obj)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        obj.setUser1(userinfo);
        obj.setCreateddate(LocalDateTime.now());
        userprofilesRepo.save(obj);
        return new ResponseEntity<>("User Profile Details Added Successfully", HttpStatus.OK);
    }
}
