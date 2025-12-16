package com.example.parttime.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Ratings
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer ratingsid;
    private Integer rating;
    private String comments;
    private LocalDateTime createddate;

    @ManyToOne
    @JoinColumn(name="jobid")
    private Jobs jobs3;

    @ManyToOne
    @JoinColumn(name="rateerid") // who gave the rating
    private User user3;

    @ManyToOne
    @JoinColumn(name="receiverid")  // who received the rating
    private User user4;
}
