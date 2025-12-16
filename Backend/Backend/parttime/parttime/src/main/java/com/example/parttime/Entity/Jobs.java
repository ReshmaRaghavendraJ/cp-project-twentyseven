package com.example.parttime.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
@Entity
@Getter
@Setter

public class Jobs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer jobid;
    private String title;
    @Lob
    @Column(name = "description", columnDefinition = "LONGTEXT")
    private String description;
    @Column(columnDefinition = "LONGTEXT")
    private String requiredskills;
    private String shifts;
    private String salary;
    private String location;
    private String physicalcapability;

    public Jobs()
    {
    }

    public Jobs(Integer jobid, String title, String requiredskills, String description, String shifts, String salary, String location, String physicalcapability, Employer employer1, List<Jobapplications> jobapplications1, List<Ratings> ratings1, List<Matchscores> matchscores2, Jobtypes jobtypes1) {
        this.jobid = jobid;
        this.title = title;
        this.requiredskills = requiredskills;
        this.description = description;
        this.shifts = shifts;
        this.salary = salary;
        this.location = location;
        this.physicalcapability = physicalcapability;
        this.employer1 = employer1;
        this.jobapplications1 = jobapplications1;
        this.ratings1 = ratings1;
        this.matchscores2 = matchscores2;
        this.jobtypes1 = jobtypes1;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getRequiredskills() {
        return requiredskills;
    }

    public void setRequiredskills(String requiredskills) {
        this.requiredskills = requiredskills;
    }

    public String getSalary() {
        return salary;
    }

    public void setSalary(String salary) {
        this.salary = salary;
    }

    public String getShifts() {
        return shifts;
    }

    public void setShifts(String shifts) {
        this.shifts = shifts;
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

    public Employer getEmployer1() {
        return employer1;
    }

    public void setEmployer1(Employer employer1) {
        this.employer1 = employer1;
    }

    public List<Jobapplications> getJobapplications1() {
        return jobapplications1;
    }

    public void setJobapplications1(List<Jobapplications> jobapplications1) {
        this.jobapplications1 = jobapplications1;
    }

    public List<Ratings> getRatings1() {
        return ratings1;
    }

    public void setRatings1(List<Ratings> ratings1) {
        this.ratings1 = ratings1;
    }

    public List<Matchscores> getMatchscores2() {
        return matchscores2;
    }

    public void setMatchscores2(List<Matchscores> matchscores2) {
        this.matchscores2 = matchscores2;
    }

    public Jobtypes getJobtypes1() {
        return jobtypes1;
    }

    public void setJobtypes1(Jobtypes jobtypes1) {
        this.jobtypes1 = jobtypes1;
    }

    @ManyToOne
    @JoinColumn(name="empid")
    private Employer employer1;

    @OneToMany(mappedBy = "jobs2")
    @JsonIgnore
    private List<Jobapplications> jobapplications1;

    @OneToMany(mappedBy = "jobs3")
    @JsonIgnore
    private List<Ratings> ratings1;

    @OneToMany(mappedBy = "jobs4")
    @JsonIgnore
    private List<Matchscores> matchscores2;

    @ManyToOne
    @JoinColumn(name="jobtypeid")
    private Jobtypes jobtypes1;

}
