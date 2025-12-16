package com.example.parttime.Controller;

import com.example.parttime.DTO.JobApplicationDetailsDTO;
import com.example.parttime.Entity.Jobapplications;
import com.example.parttime.Entity.Userprofiles;
import com.example.parttime.Repositories.JobapplicationsRepo;
import com.example.parttime.Repositories.JobsRepo;
import com.example.parttime.Repositories.UserRepo;
import com.example.parttime.Repositories.UserprofilesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class JobapplicationsController
{
    @Autowired
    JobapplicationsRepo jobapplicationsRepo;

    @Autowired
    JobsRepo jobsRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    UserprofilesRepo userprofilesRepo;

    /* Add Job Applications Details */
    @PostMapping("/addjobapplications/{jobid}/{userid}")
    public ResponseEntity<?> addjobapplications(@PathVariable Integer jobid,
                                                @PathVariable Integer userid) {

        var jobsinfo = jobsRepo.findById(jobid)
                .orElseThrow(() -> new RuntimeException("Job ID not found"));

        var userinfo = userRepo.findById(userid)
                .orElseThrow(() -> new RuntimeException("User ID not found"));

        // Check if record already exists
        Optional<Jobapplications> existingOpt =
                jobapplicationsRepo.findByJobs2AndUser2(jobsinfo, userinfo);

        if (existingOpt.isPresent()) {
            var existing = existingOpt.get();

            // Already Applied
            if ("Applied".equalsIgnoreCase(existing.getStatus())) {
                return new ResponseEntity<>("Job Application already Applied", HttpStatus.BAD_REQUEST);
            }
            // If previously canceled → Reapply
            existing.setStatus("Applied");
            existing.setApplieddate(LocalDateTime.now());
            jobapplicationsRepo.save(existing);
            return new ResponseEntity<>("Job Application Re-Applied Successfully", HttpStatus.OK);
        }

        // No existing record → create new application
            Jobapplications newApp = new Jobapplications();
            newApp.setJobs2(jobsinfo);
            newApp.setUser2(userinfo);
            newApp.setStatus("Applied");
            newApp.setApplieddate(LocalDateTime.now());
            jobapplicationsRepo.save(newApp);
            return new ResponseEntity<>("Job Applied Successfully", HttpStatus.OK);
        }



    /* Cancel Job Application */
    @PutMapping("/canceljobapplications/{jobid}/{userid}")
    public ResponseEntity<?> canceljobapplications(@PathVariable Integer jobid,@PathVariable Integer userid)
    {
        var jobinfo=jobsRepo.findById(jobid).orElseThrow(()->new RuntimeException("Jobid not found"));
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        Optional<Jobapplications> existingopt=jobapplicationsRepo.findByJobs2AndUser2(jobinfo,userinfo);
        if(existingopt.isEmpty())
        {
            return new ResponseEntity<>("Job Application not found",HttpStatus.NOT_FOUND);
        }
        Jobapplications  existing=existingopt.get();
        if("Canceled".equalsIgnoreCase(existing.getStatus()))
        {
            return new ResponseEntity<>("Job application already Canceled",HttpStatus.BAD_REQUEST);
        }
        existing.setStatus("Canceled");
        jobapplicationsRepo.save(existing);
        return new ResponseEntity<>("Job Application Canceled Successfully",HttpStatus.OK);
    }


        /* Display All Job Applications - Without DTO */
    @GetMapping("/displayalljobappl")
    public ResponseEntity<?> displayalljobappl()
    {
        List<Jobapplications> jobapplicationsList=jobapplicationsRepo.findAll();
        return new ResponseEntity<>(jobapplicationsList,HttpStatus.OK);
    }

    /* DTO - Controller for display all job app - DTO */
    @GetMapping("/displayalljobapp")
    public ResponseEntity<?> displayalljobapp() {

        List<Jobapplications> list =
                jobapplicationsRepo.findAllWithUserProfile();

        List<JobApplicationDetailsDTO> dtoList = new ArrayList<>();

        for (Jobapplications ja : list) {

            JobApplicationDetailsDTO dto = new JobApplicationDetailsDTO();

            dto.setApplicationid(ja.getApplicationid());
            dto.setStatus(ja.getStatus());
            dto.setApplieddate(ja.getApplieddate());

            // User
            if (ja.getUser2() != null) {
                dto.setUserid(ja.getUser2().getUserid());
                dto.setUsername(ja.getUser2().getUsername());
                dto.setEmail(ja.getUser2().getEmailid());
            }

            //Jobs
            dto.setJobid(ja.getJobs2().getJobid());
            dto.setTitle(ja.getJobs2().getTitle());

            // User Profile
            Userprofiles profile = (Userprofiles) userprofilesRepo
                    .findByUser1(ja.getUser2())
                    .orElse(null);

            if (profile != null) {
                dto.setProfileid(profile.getProfileid());
                dto.setAge(profile.getAge());
                dto.setGender(profile.getGender());
                dto.setLocation(profile.getLocation());
                dto.setPhysicalcapability(profile.getPhysicalcapability());
                dto.setPhoneno(profile.getPhoenno());
                dto.setPic(profile.getPic());
            }

            dtoList.add(dto);
        }

        return ResponseEntity.ok(dtoList);
    }


    /* Get Job Application */
    @GetMapping("/getjobapp/{jobid}")
    public ResponseEntity<?> getjobapp(@PathVariable Integer jobid) {

        List<Jobapplications> list =
                jobapplicationsRepo.findByJobIdWithUser(jobid);

        List<JobApplicationDetailsDTO> dtoList = new ArrayList<>();

        for (Jobapplications ja : list) {

            JobApplicationDetailsDTO dto = new JobApplicationDetailsDTO();

            dto.setApplicationid(ja.getApplicationid());
            dto.setStatus(ja.getStatus());
            dto.setApplieddate(ja.getApplieddate());

            dto.setJobid(ja.getJobs2().getJobid());
            dto.setTitle(ja.getJobs2().getTitle());

            dto.setUserid(ja.getUser2().getUserid());
            dto.setUsername(ja.getUser2().getUsername());
            dto.setEmail(ja.getUser2().getEmailid());

            Userprofiles profile =
                    (Userprofiles) userprofilesRepo.findByUser1(ja.getUser2()).orElse(null);

            if (profile != null) {
                dto.setProfileid(profile.getProfileid());
                dto.setAge(profile.getAge());
                dto.setGender(profile.getGender());
                dto.setLocation(profile.getLocation());
                dto.setPhysicalcapability(profile.getPhysicalcapability());
                dto.setPhoneno(profile.getPhoenno());
                dto.setPic(profile.getPic());
            }

            dtoList.add(dto);
        }

        return ResponseEntity.ok(dtoList);
    }

    /* Display Jod Application Details - Userid */
    @GetMapping("/getjobapplication/{userid}")
    public ResponseEntity<List<JobApplicationDetailsDTO>> getJobApplication(@PathVariable Integer userid) {
        var userinfo = userRepo.findById(userid)
                .orElseThrow(() -> new RuntimeException("Userid not found"));

        List<Jobapplications> jobapplicationsList = jobapplicationsRepo.findByUser2(userinfo);

        List<JobApplicationDetailsDTO> dtoList = new ArrayList<>();
        for (Jobapplications ja : jobapplicationsList) {
            Userprofiles profile = (Userprofiles) userprofilesRepo.findByUser1(ja.getUser2()).orElse(null);

            JobApplicationDetailsDTO dto = new JobApplicationDetailsDTO();
            dto.setApplicationid(ja.getApplicationid());
            dto.setStatus(ja.getStatus());
            dto.setApplieddate(ja.getApplieddate());

            dto.setJobid(ja.getJobs2().getJobid());
            dto.setTitle(ja.getJobs2().getTitle());
            dto.setLocation(ja.getJobs2().getLocation());
            dto.setEmail(ja.getUser2().getEmailid());

            if (profile != null) {
                dto.setPic(profile.getPic());
                dto.setAge(profile.getAge());
                dto.setGender(profile.getGender());
                dto.setPhysicalcapability(profile.getPhysicalcapability());
                dto.setPhoneno(profile.getPhoenno());
            }

            dtoList.add(dto);
        }
        return ResponseEntity.ok(dtoList);
    }

}
