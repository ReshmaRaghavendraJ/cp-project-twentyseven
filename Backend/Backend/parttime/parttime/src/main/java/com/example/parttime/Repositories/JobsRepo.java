package com.example.parttime.Repositories;

import com.example.parttime.Entity.Employer;
import com.example.parttime.Entity.Jobs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobsRepo extends JpaRepository<Jobs,Integer>
{
    List<Jobs> findByEmployer1(Employer empinfo);
}
