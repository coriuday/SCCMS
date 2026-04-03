package com.sccms.department;

import com.sccms.exception.DuplicateResourceException;
import com.sccms.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    @Transactional(readOnly = true)
    public List<Department> getAll() {
        return departmentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Department getById(UUID id) {
        return departmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Department", "id", id));
    }

    @Transactional
    public Department create(Department department) {
        if (departmentRepository.existsByName(department.getName())) {
            throw new DuplicateResourceException("Department already exists: " + department.getName());
        }
        return departmentRepository.save(department);
    }

    @Transactional
    public Department update(UUID id, Department updated) {
        Department dept = getById(id);
        dept.setName(updated.getName());
        dept.setDescription(updated.getDescription());
        dept.setHeadEmail(updated.getHeadEmail());
        dept.setIsActive(updated.getIsActive());
        return departmentRepository.save(dept);
    }
}
