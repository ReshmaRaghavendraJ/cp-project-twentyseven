package com.example.parttime.Repositories;

import com.example.parttime.Entity.User;
import com.example.parttime.Entity.Userprofiles;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserprofilesRepo extends JpaRepository<Userprofiles,Integer>
{
    Optional<Object> findByUser1(User user2);
}
