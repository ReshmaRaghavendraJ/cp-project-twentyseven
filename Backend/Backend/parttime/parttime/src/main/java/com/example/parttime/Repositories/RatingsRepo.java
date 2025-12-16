package com.example.parttime.Repositories;

import com.example.parttime.Entity.Ratings;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RatingsRepo extends JpaRepository<Ratings,Integer>
{
}
