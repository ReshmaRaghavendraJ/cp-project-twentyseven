package com.example.parttime.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Jobapplications
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer applicationid;
    private String status;
    private LocalDateTime applieddate;

    public Jobapplications()
    {
    }

    public Jobapplications(Integer applicationid, String status, LocalDateTime applieddate, Jobs jobs2, User user2) {
        this.applicationid = applicationid;
        this.status = status;
        this.applieddate = applieddate;
        this.jobs2 = jobs2;
        this.user2 = user2;
    }

    public Integer getApplicationid() {
        return applicationid;
    }

    public void setApplicationid(Integer applicationid) {
        this.applicationid = applicationid;
    }

    public LocalDateTime getApplieddate() {
        return applieddate;
    }

    public void setApplieddate(LocalDateTime applieddate) {
        this.applieddate = applieddate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Jobs getJobs2() {
        return jobs2;
    }

    public void setJobs2(Jobs jobs2) {
        this.jobs2 = jobs2;
    }

    public User getUser2() {
        return user2;
    }

    public void setUser2(User user2) {
        this.user2 = user2;
    }

    @ManyToOne
    @JoinColumn(name="jobid")
    private Jobs jobs2;

    @ManyToOne
    @JoinColumn(name="userid")
    private User user2;


}
