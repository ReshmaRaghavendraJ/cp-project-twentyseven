package com.example.parttime.Repositories;

import com.example.parttime.DTO.JobApplicationDetailsDTO;
import com.example.parttime.Entity.Jobapplications;
import com.example.parttime.Entity.Jobs;
import com.example.parttime.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JobapplicationsRepo extends JpaRepository<Jobapplications,Integer>
{


    Optional<Jobapplications> findByJobs2AndUser2(Jobs jobsinfo, User userinfo);

    List<Jobapplications> findByJobs2(Jobs jobinfo);

    @Query("""
        SELECT ja FROM Jobapplications ja
        JOIN FETCH ja.user2 u
        JOIN FETCH ja.jobs2 j   
        LEFT JOIN FETCH Userprofiles up ON up.user1 = u
    """)
    List<Jobapplications> findAllWithUserProfile();


    // ✅ Employer → All applied users
    @Query("""
        SELECT new com.example.parttime.DTO.JobApplicationDetailsDTO(
            ja.applicationid, ja.status, ja.applieddate,
            u.userid, u.username, u.emailid,
            j.jobid, j.title,
            p.profileid, p.age, p.gender, p.location,
            p.physicalcapability, p.phoenno, p.pic
        )
        FROM Jobapplications ja
        JOIN ja.jobs2 j
        JOIN j.employer1 e
        JOIN ja.user2 u
        JOIN u.userprofiles1 p
        WHERE e.empid = :empid
        ORDER BY ja.applieddate DESC
    """)
    List<JobApplicationDetailsDTO> getAppliedUsersByEmployer(@Param("empid") Integer empid);

    // ✅ Job → applications + user
    @Query("""
        SELECT ja
        FROM Jobapplications ja
        JOIN FETCH ja.jobs2 j
        JOIN FETCH ja.user2 u
        WHERE j.jobid = :jobid
    """)
    List<Jobapplications> findByJobIdWithUser(
            @Param("jobid") Integer jobid
    );

    List<Jobapplications> findByUser2(User userinfo);
}
