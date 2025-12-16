package com.example.parttime.Repositories;

import com.example.parttime.Entity.Employer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployerRepo extends JpaRepository<Employer,Integer>
{
    Optional<Employer> findByEmailid(String emailid);
}
