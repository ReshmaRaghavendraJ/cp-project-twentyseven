package com.example.parttime.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Employer
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer empid;
    private String empname;
    private String address;
    private String phoneno;
    private String emailid;
    private String password;
    private String status;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Employer()
    {
    }

    public Employer(Integer empid, String empname, String address, String emailid, String phoneno, String password, String status, String pic, List<Jobs> jobs1) {
        this.empid = empid;
        this.empname = empname;
        this.address = address;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.password = password;
        this.status = status;
        this.pic = pic;
        this.jobs1 = jobs1;
    }

    public Integer getEmpid() {
        return empid;
    }

    public void setEmpid(Integer empid) {
        this.empid = empid;
    }

    public String getEmpname() {
        return empname;
    }

    public void setEmpname(String empname) {
        this.empname = empname;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public List<Jobs> getJobs1() {
        return jobs1;
    }

    public void setJobs1(List<Jobs> jobs1) {
        this.jobs1 = jobs1;
    }

    @OneToMany(mappedBy = "employer1")
    @JsonIgnore
    private List<Jobs> jobs1;
}
