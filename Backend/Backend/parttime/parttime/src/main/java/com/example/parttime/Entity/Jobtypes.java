package com.example.parttime.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Jobtypes
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer jobtypeid;
    private String jobtype;

    public Jobtypes()
    {
    }

    public Jobtypes(Integer jobtypeid, String jobtype, List<Jobs> jobs5) {
        this.jobtypeid = jobtypeid;
        this.jobtype = jobtype;
        Jobs5 = jobs5;
    }

    public Integer getJobtypeid() {
        return jobtypeid;
    }

    public void setJobtypeid(Integer jobtypeid) {
        this.jobtypeid = jobtypeid;
    }

    public String getJobtype() {
        return jobtype;
    }

    public void setJobtype(String jobtype) {
        this.jobtype = jobtype;
    }

    public List<Jobs> getJobs5() {
        return Jobs5;
    }

    public void setJobs5(List<Jobs> jobs5) {
        Jobs5 = jobs5;
    }

    @OneToMany(mappedBy = "jobtypes1")
    @JsonIgnore
    private List<Jobs> Jobs5;
}
