package com.example.parttime.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Matchscores
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer scoreid;
    private Integer score;
    private String recommendation;

    public Matchscores()
    {
    }

    public Matchscores(Integer scoreid, Integer score, String recommendation, User user5, Jobs jobs4) {
        this.scoreid = scoreid;
        this.score = score;
        this.recommendation = recommendation;
        this.user5 = user5;
        this.jobs4 = jobs4;
    }

    public Integer getScoreid() {
        return scoreid;
    }

    public void setScoreid(Integer scoreid) {
        this.scoreid = scoreid;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }

    public Jobs getJobs4() {
        return jobs4;
    }

    public void setJobs4(Jobs jobs4) {
        this.jobs4 = jobs4;
    }

    public User getUser5() {
        return user5;
    }

    public void setUser5(User user5) {
        this.user5 = user5;
    }

    @ManyToOne
    @JoinColumn(name = "userid")
    private User user5;

    @ManyToOne
    @JoinColumn(name = "jobid")
    private Jobs jobs4;

}
