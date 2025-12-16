package com.example.parttime.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class User
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userid;
    private String username;
    private String emailid;
    private String password;


    public User()
    {
    }

    public User(Integer userid, String username, String emailid, String password, List<Userprofiles> userprofiles1, List<Jobapplications> jobapplications2, List<Ratings> ratings2, List<Ratings> ratings3, List<Matchscores> matchscores1) {
        this.userid = userid;
        this.username = username;
        this.emailid = emailid;
        this.password = password;
        this.userprofiles1 = userprofiles1;
        this.jobapplications2 = jobapplications2;
        this.ratings2 = ratings2;
        this.ratings3 = ratings3;
        this.matchscores1 = matchscores1;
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

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Userprofiles> getUserprofiles1() {
        return userprofiles1;
    }

    public void setUserprofiles1(List<Userprofiles> userprofiles1) {
        this.userprofiles1 = userprofiles1;
    }

    public List<Jobapplications> getJobapplications2() {
        return jobapplications2;
    }

    public void setJobapplications2(List<Jobapplications> jobapplications2) {
        this.jobapplications2 = jobapplications2;
    }

    public List<Ratings> getRatings2() {
        return ratings2;
    }

    public void setRatings2(List<Ratings> ratings2) {
        this.ratings2 = ratings2;
    }

    public List<Ratings> getRatings3() {
        return ratings3;
    }

    public void setRatings3(List<Ratings> ratings3) {
        this.ratings3 = ratings3;
    }

    public List<Matchscores> getMatchscores1() {
        return matchscores1;
    }

    public void setMatchscores1(List<Matchscores> matchscores1) {
        this.matchscores1 = matchscores1;
    }

    @OneToMany(mappedBy = "user1")
    @JsonIgnore
    private List<Userprofiles> userprofiles1;

    @OneToMany(mappedBy = "user2")
    @JsonIgnore
    private List<Jobapplications> jobapplications2;

    @OneToMany(mappedBy = "user3")
    @JsonIgnore
    private List<Ratings> ratings2;

    @OneToMany(mappedBy = "user4")
    @JsonIgnore
    private List<Ratings> ratings3;

    @OneToMany(mappedBy = "user5")
    @JsonIgnore
    private List<Matchscores> matchscores1;

}
