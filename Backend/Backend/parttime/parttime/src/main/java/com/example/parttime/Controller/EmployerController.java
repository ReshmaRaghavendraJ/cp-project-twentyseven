package com.example.parttime.Controller;

import com.example.parttime.DTO.Emaildata;
import com.example.parttime.DTO.JobApplicationDetailsDTO;
import com.example.parttime.Entity.Employer;
import com.example.parttime.Entity.User;
import com.example.parttime.Repositories.EmployerRepo;
import com.example.parttime.Repositories.JobapplicationsRepo;
import com.example.parttime.SmtpServices.SmtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class EmployerController
{
    @Autowired
    EmployerRepo employerRepo;


    @Autowired
    private SmtpService smtpservice;

    @Autowired
    JobapplicationsRepo jobapplicationsRepo;

    /* Employer Login Check */
    @GetMapping("/employerlogincheck/{emailid}/{password}")
    public ResponseEntity<?> employerlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Employer> employerOptional=employerRepo.findByEmailid(emailid);
        if(!employerOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var employerinfo=employerOptional.get();
        if(employerinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(employerinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.OK);
        }
    }

    /* Add Employer Details */
    @PostMapping("/Registeremployer")
    public ResponseEntity<?> Registeremployer(@RequestBody Employer obj)
    {
        obj.setStatus("Applied");
        employerRepo.save(obj);
        return new ResponseEntity<>("Employer Details added Successfully",HttpStatus.OK);
    }

    /* Display All Employer */
    @GetMapping("/displayallemployer")
    public ResponseEntity<?> displayallemployer()
    {
        List<Employer> employerList=employerRepo.findAll();
        return new ResponseEntity<>(employerList,HttpStatus.OK);
    }

    /* Approve Employer */
    @PutMapping("/approveemployer/{empid}")
    public ResponseEntity<?> approveemployer(@PathVariable Integer empid)
    {

        var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Empid not found"));
        Emaildata emaildata=new Emaildata();
        emaildata.setRecipient(empinfo.getEmailid());
        emaildata.setSubject("Employer Account Approved");
        emaildata.setMessage("Your employer account request has been approved. Please contact admin for more details.");
        smtpservice.sendMail(emaildata);
        empinfo.setStatus("Approved");
        employerRepo.save(empinfo);
        return new ResponseEntity<>("Employer Approved",HttpStatus.OK);
    }

    /* Reject Employer */
    @PutMapping("/rejectemployer/{empid}")
    public ResponseEntity<?> rejectemployer(@PathVariable Integer empid)
    {

        var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Empid not found"));
        Emaildata emaildata=new Emaildata();
        emaildata.setRecipient(empinfo.getEmailid());
        emaildata.setSubject("Employer Account Rejected");
        emaildata.setMessage("Your employer account request has been rejected. Please contact admin for more details.");
        smtpservice.sendMail(emaildata);
        empinfo.setStatus("Rejected");
        employerRepo.save(empinfo);
        return new ResponseEntity<>("Employer Rejected",HttpStatus.OK);
    }

    /* Display Particular Employer Details - DTO */
    @GetMapping("/getemployer/{empid}")
    public ResponseEntity<?> getemployer(@PathVariable Integer empid) {

        List<JobApplicationDetailsDTO> list =
                jobapplicationsRepo.getAppliedUsersByEmployer(empid);

        return ResponseEntity.ok(list);
    }

    /* Display Employer- Without DTO */
    @GetMapping("/getemployer1/{empid}")
    public ResponseEntity<?> getemployer1(@PathVariable Integer empid)
    {

       var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Employerid not found"));
        return new ResponseEntity(empinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/Updatepassword/{empid}")
    public ResponseEntity<?> Updatepassword(@PathVariable Integer empid,@RequestBody Employer obj)
    {
        var empinfo=employerRepo.findById(empid).orElseThrow(()->new RuntimeException("Employerid not found"));
        empinfo.setPassword(obj.getPassword());
        employerRepo.save(empinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }




}
