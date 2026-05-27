package com.bankloan.backend.services;

import com.bankloan.backend.dtos.request.EmployeeRequestDTO;
import com.bankloan.backend.dtos.response.EmployeeResponseDTO;

import java.util.List;

public interface AdminService {
    EmployeeResponseDTO createEmployee(EmployeeRequestDTO request);

    List<EmployeeResponseDTO> getAllEmployees();

    void deleteEmployee(Long employeeId);
}