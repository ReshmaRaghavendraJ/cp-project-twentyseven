package com.example.parttime.Controller;

import com.example.parttime.Entity.Jobs;
import com.example.parttime.Repositories.EmployerRepo;
import com.example.parttime.Repositories.JobsRepo;
import com.example.parttime.Repositories.JobtypesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class JobsController
{
    @Autowired
    JobsRepo jobsRepo;

    @Autowired
    EmployerRepo employerRepo;

    @Autowired
    JobtypesRepo jobtypesRepo;

    /* Post Jobs - Employer */
    @PostMapping("/postjobs/{empid}/{jobtypeid}")
    public ResponseEntity<?> postjobs(@PathVariable Integer empid,@PathVariable Integer jobtypeid,@RequestBody Jobs obj)
    {
        var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Employerid not found"));
        var jobtypeinfo=jobtypesRepo.findById(jobtypeid).orElseThrow(()->new RuntimeException("Jobtypeid not found"));
        obj.setEmployer1(empinfo);
        obj.setJobtypes1(jobtypeinfo);
        jobsRepo.save(obj);
        return new ResponseEntity<>("Jobs Posted Successfully", HttpStatus.OK);
    }

    /* Dispaly All Jobs */
    @GetMapping("/displayalljobs")
    public ResponseEntity<?> displayalljobs()
    {
        List<Jobs> jobsList=jobsRepo.findAll();
        return new ResponseEntity<>(jobsList,HttpStatus.OK);
    }

    @GetMapping("/getjobs/{empid}")
    public ResponseEntity<?> getjobs(@PathVariable Integer empid)
    {
        var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Employerid not found"));
        List<Jobs> jobsList =jobsRepo.findByEmployer1(empinfo);
        return new ResponseEntity<>(jobsList,HttpStatus.OK);
    }
}
