package com.example.parttime.Controller;

import com.example.parttime.Entity.Jobtypes;
import com.example.parttime.Repositories.JobtypesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class JobtypesController
{
    @Autowired
    JobtypesRepo jobtypesRepo;

    /* Add Job Types */
    @PostMapping("/addjobtypes")
    public ResponseEntity<?> addjobtypes(@RequestBody Jobtypes obj)
    {
        jobtypesRepo.save(obj);
        return new ResponseEntity<>("Jobtypes added Successfully", HttpStatus.OK);
    }

    /* Display All Jobtypes */
    @GetMapping("/displayalljobtypes")
    public ResponseEntity<?> displayalljobtypes()
    {
        List<Jobtypes> jobtypesList=jobtypesRepo.findAll();
        return new ResponseEntity<>(jobtypesList,HttpStatus.OK);
    }
}
