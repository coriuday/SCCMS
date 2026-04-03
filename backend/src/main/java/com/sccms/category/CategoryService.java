package com.sccms.category;

import com.sccms.exception.DuplicateResourceException;
import com.sccms.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<Category> getAll() {
        return categoryRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Category> getActive() {
        return categoryRepository.findByIsActiveTrue();
    }

    @Transactional(readOnly = true)
    public Category getById(UUID id) {
        return categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id));
    }

    @Transactional
    public Category create(Category category) {
        if (categoryRepository.existsByName(category.getName())) {
            throw new DuplicateResourceException("Category already exists: " + category.getName());
        }
        return categoryRepository.save(category);
    }

    @Transactional
    public Category update(UUID id, Category updated) {
        Category cat = getById(id);
        cat.setName(updated.getName());
        cat.setDescription(updated.getDescription());
        cat.setDefaultPriority(updated.getDefaultPriority());
        cat.setIsActive(updated.getIsActive());
        return categoryRepository.save(cat);
    }
}
