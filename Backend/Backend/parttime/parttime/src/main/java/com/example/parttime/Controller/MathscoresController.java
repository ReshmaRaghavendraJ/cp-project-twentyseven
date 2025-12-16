package com.example.parttime.Controller;

import com.example.parttime.DTO.MatchscoreDTO;
import com.example.parttime.Entity.*;
import com.example.parttime.Repositories.JobapplicationsRepo;
import com.example.parttime.Repositories.JobsRepo;
import com.example.parttime.Repositories.MatchscoresRepo;
import com.example.parttime.Repositories.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class MathscoresController
{
    @Autowired
    private JobapplicationsRepo jobapplicationsRepo;

    @Autowired
    private MatchscoresRepo matchscoresRepo;

    @Autowired
    JobsRepo jobsRepo;

    @Autowired
    UserRepo userRepo;

    @PostMapping("/generate-score/{applicationid}")
    public ResponseEntity<?> generateScore(@PathVariable Integer applicationid) {

        Jobapplications app = jobapplicationsRepo.findById(applicationid)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        User user = app.getUser2();
        Jobs job = app.getJobs2();

        var existingScore = matchscoresRepo.findByUser5AndJobs4(user, job);

        if (existingScore.isPresent()) {
            // ✅ Return existing score so user can view anytime
            return ResponseEntity.ok(existingScore.get());
        }


        int score = 0;

        // 1️⃣ AGE – 20%
        Userprofiles profile = user.getUserprofiles1().isEmpty()
                ? null
                : user.getUserprofiles1().get(0);

        if (profile != null && profile.getAge() != null) {
            if (profile.getAge() >= 18 && profile.getAge() <= 35) {
                score += 20;
            }
        }

        // 2️⃣ PHYSICAL CAPABILITY – 30%
        if (profile != null &&
                profile.getPhysicalcapability() != null &&
                job.getPhysicalcapability() != null &&
                profile.getPhysicalcapability().equalsIgnoreCase(job.getPhysicalcapability())) {
            score += 30;
        }

        // 3️⃣ LOCATION – 20%
        if (profile != null &&
                profile.getLocation() != null &&
                job.getLocation() != null &&
                profile.getLocation().equalsIgnoreCase(job.getLocation())) {
            score += 20;
        }

        // 4️⃣ APPLICATION STATUS – 10%
        if ("Applied".equalsIgnoreCase(app.getStatus())) {
            score += 10;
        }

        // 5️⃣ PROFILE EXISTS – 20%
        if (profile != null) {
            score += 20;
        }

        String recommendation;
        if (score >= 80) recommendation = "Highly Recommended";
        else if (score >= 50) recommendation = "Moderate Match";
        else recommendation = "Not Suitable";

        Matchscores ms = new Matchscores();
        ms.setJobs4(job);
        ms.setUser5(user);
        ms.setScore(score);
        ms.setRecommendation(recommendation);

        matchscoresRepo.save(ms);

        return ResponseEntity.ok(ms);
    }

    /* Dispaly Particular Math Score Details - Employer */
    @GetMapping("/displaymatchscores/{jobid}")
    public ResponseEntity<?> displaymatchscores(@PathVariable Integer jobid) {

        var job = jobsRepo.findById(jobid)
                .orElseThrow(() -> new RuntimeException("Jobid not found"));

        List<Matchscores> list = matchscoresRepo.findByJobs4(job);

        List<MatchscoreDTO> dtoList = list.stream().map(ms -> {
            MatchscoreDTO dto = new MatchscoreDTO();
            dto.setScoreid(ms.getScoreid());
            dto.setScore(ms.getScore());
            dto.setRecommendation(ms.getRecommendation());

            User user = ms.getUser5();
            dto.setUsername(user.getUsername());
            dto.setEmail(user.getEmailid());

            // ✅ GET PROFILE PIC
            if (user.getUserprofiles1() != null && !user.getUserprofiles1().isEmpty()) {
                dto.setPic(user.getUserprofiles1().get(0).getPic());
            }

            return dto;
        }).toList();

        return ResponseEntity.ok(dtoList);
    }

    /* Display Particular User's Match Scores */
    @GetMapping("/getscores/{userid}")
    public ResponseEntity<?> getscores(@PathVariable Integer userid) {

        var userinfo = userRepo.findById(userid)
                .orElseThrow(() -> new RuntimeException("Userid not found"));

        List<Matchscores> scores = matchscoresRepo.findByUser5(userinfo);

        List<MatchscoreDTO> dtoList = scores.stream().map(ms -> {
            MatchscoreDTO dto = new MatchscoreDTO();

            dto.setScoreid(ms.getScoreid());
            dto.setScore(ms.getScore());
            dto.setRecommendation(ms.getRecommendation());

            dto.setUsername(ms.getUser5().getUsername());
            dto.setEmail(ms.getUser5().getEmailid());

            // ✅ GET PIC SAFELY
            if (ms.getUser5().getUserprofiles1() != null &&
                    !ms.getUser5().getUserprofiles1().isEmpty()) {
                dto.setPic(ms.getUser5().getUserprofiles1().get(0).getPic());
            }

            return dto;
        }).toList();

        return ResponseEntity.ok(dtoList);
    }

}
