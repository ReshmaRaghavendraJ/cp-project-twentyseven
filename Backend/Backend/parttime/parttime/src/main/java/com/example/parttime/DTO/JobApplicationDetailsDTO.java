package com.example.parttime.DTO;

import java.time.LocalDateTime;

public class JobApplicationDetailsDTO {

    private Integer applicationid;
    private String status;
    private LocalDateTime applieddate;

    private Integer userid;
    private String username;
    private String email;

    private Integer jobid;
    private String title;

    private Integer profileid;
    private Integer age;
    private String gender;
    private String location;
    private String physicalcapability;
    private String phoneno;
    private String pic;

    // ✅ REQUIRED: No-arg constructor
    public JobApplicationDetailsDTO() {

    }

    // ✅ REQUIRED: JPQL constructor (ORDER MUST MATCH QUERY)
    public JobApplicationDetailsDTO(
            Integer applicationid,
            String status,
            LocalDateTime applieddate,

            Integer userid,
            String username,
            String email,

            Integer jobid,
            String title,

            Integer profileid,
            Integer age,
            String gender,
            String location,
            String physicalcapability,
            String phoneno,
            String pic
    ) {
        this.applicationid = applicationid;
        this.status = status;
        this.applieddate = applieddate;

        this.userid = userid;
        this.username = username;
        this.email = email;

        this.jobid = jobid;
        this.title = title;

        this.profileid = profileid;
        this.age = age;
        this.gender = gender;
        this.location = location;
        this.physicalcapability = physicalcapability;
        this.phoneno = phoneno;
        this.pic = pic;
    }

    // ===== getters & setters (unchanged) =====
    // (keep all your existing getters & setters)


    public Integer getApplicationid() {
        return applicationid;
    }

    public void setApplicationid(Integer applicationid) {
        this.applicationid = applicationid;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getApplieddate() {
        return applieddate;
    }

    public void setApplieddate(LocalDateTime applieddate) {
        this.applieddate = applieddate;
    }

    public Integer getUserid() {
        return userid;
    }

    public void setUserid(Integer userid) {
        this.userid = userid;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getJobid() {
        return jobid;
    }

    public void setJobid(Integer jobid) {
        this.jobid = jobid;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public Integer getProfileid() {
        return profileid;
    }

    public void setProfileid(Integer profileid) {
        this.profileid = profileid;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPhysicalcapability() {
        return physicalcapability;
    }

    public void setPhysicalcapability(String physicalcapability) {
        this.physicalcapability = physicalcapability;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }
}
