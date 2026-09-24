package com.fatimazahramassane.billingservice.repository;

import com.fatimazahramassane.billingservice.entities.Bill;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BillRepository extends JpaRepository<Bill,Long> {
}
