package com.example.parttime.Repositories;

import com.example.parttime.Entity.Jobs;
import com.example.parttime.Entity.Matchscores;
import com.example.parttime.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MatchscoresRepo extends JpaRepository<Matchscores,Integer>
{
    Optional<Object> findByUser5AndJobs4(User user, Jobs job);

    List<Matchscores> findByJobs4(Jobs jobinfo);

    List<Matchscores> findByUser5(User userinfo);
}
