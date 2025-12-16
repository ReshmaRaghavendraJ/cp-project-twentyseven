package com.example.parttime.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Userprofiles
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer profileid;
    private Integer age;
    private String phoenno;
    private String gender;
    private String location;
    private String physicalcapability;
    private LocalDateTime createddate;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Userprofiles()
    {
    }

    public Userprofiles(Integer profileid, Integer age, String phoenno, String gender, String location,  String physicalcapability, LocalDateTime createddate,String pic, User user1) {
        this.profileid = profileid;
        this.age = age;
        this.phoenno = phoenno;
        this.gender = gender;
        this.location = location;
        this.physicalcapability = physicalcapability;
        this.createddate = createddate;
        this.pic = pic;
        this.user1 = user1;
    }

    public Integer getProfileid() {
        return profileid;
    }

    public void setProfileid(Integer profileid) {
        this.profileid = profileid;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getPhoenno() {
        return phoenno;
    }

    public void setPhoenno(String phoenno) {
        this.phoenno = phoenno;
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

    public LocalDateTime getCreateddate() {
        return createddate;
    }

    public void setCreateddate(LocalDateTime createddate) {
        this.createddate = createddate;
    }


    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public User getUser1() {
        return user1;
    }

    public void setUser1(User user1) {
        this.user1 = user1;
    }

    @ManyToOne
    @JoinColumn(name="userid")
    private User user1;

}
