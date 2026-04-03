-- ============================================================
-- V2: Seed default departments and categories
-- ============================================================

-- Departments
INSERT INTO departments (id, name, description, head_email) VALUES
    (gen_random_uuid(), 'IT Services', 'Information Technology and Network Services', 'it-head@campus.edu'),
    (gen_random_uuid(), 'Maintenance', 'Building and Infrastructure Maintenance', 'maintenance@campus.edu'),
    (gen_random_uuid(), 'Housekeeping', 'Cleanliness and Hygiene Services', 'housekeeping@campus.edu'),
    (gen_random_uuid(), 'Security', 'Campus Safety and Security', 'security@campus.edu'),
    (gen_random_uuid(), 'Academic Affairs', 'Academic Administration and Faculty', 'academics@campus.edu'),
    (gen_random_uuid(), 'Transport', 'Campus Transport and Parking', 'transport@campus.edu'),
    (gen_random_uuid(), 'Hostel Administration', 'Student Hostel and Mess Management', 'hostel@campus.edu');

-- Categories (linked to departments by name match)
INSERT INTO categories (id, name, description, department_id, default_priority) VALUES
    (gen_random_uuid(), 'Network & WiFi Issues', 'Internet connectivity and network problems',
     (SELECT id FROM departments WHERE name = 'IT Services'), 'HIGH'),
    (gen_random_uuid(), 'Computer Lab Issues', 'Problems with lab computers on software',
     (SELECT id FROM departments WHERE name = 'IT Services'), 'MEDIUM'),
    (gen_random_uuid(), 'Plumbing', 'Water leaks, pipe issues, drainage',
     (SELECT id FROM departments WHERE name = 'Maintenance'), 'HIGH'),
    (gen_random_uuid(), 'Electrical', 'Lighting, power outlets, electrical faults',
     (SELECT id FROM departments WHERE name = 'Maintenance'), 'HIGH'),
    (gen_random_uuid(), 'Furniture & Fixtures', 'Broken desks, chairs, boards',
     (SELECT id FROM departments WHERE name = 'Maintenance'), 'MEDIUM'),
    (gen_random_uuid(), 'Classroom Cleanliness', 'Dirty classrooms, waste removal',
     (SELECT id FROM departments WHERE name = 'Housekeeping'), 'MEDIUM'),
    (gen_random_uuid(), 'Washroom Issues', 'Bathroom hygiene and maintenance',
     (SELECT id FROM departments WHERE name = 'Housekeeping'), 'HIGH'),
    (gen_random_uuid(), 'Safety Hazard', 'Unsafe conditions, fire hazards, accidents',
     (SELECT id FROM departments WHERE name = 'Security'), 'CRITICAL'),
    (gen_random_uuid(), 'Theft / Loss', 'Stolen items, security breaches',
     (SELECT id FROM departments WHERE name = 'Security'), 'HIGH'),
    (gen_random_uuid(), 'Faculty Issue', 'Teaching quality, schedule problems',
     (SELECT id FROM departments WHERE name = 'Academic Affairs'), 'MEDIUM'),
    (gen_random_uuid(), 'Exam Related', 'Examination grievances, result issues',
     (SELECT id FROM departments WHERE name = 'Academic Affairs'), 'HIGH'),
    (gen_random_uuid(), 'Bus / Shuttle', 'Transport schedule, route issues',
     (SELECT id FROM departments WHERE name = 'Transport'), 'MEDIUM'),
    (gen_random_uuid(), 'Parking', 'Parking space, vehicle safety',
     (SELECT id FROM departments WHERE name = 'Transport'), 'LOW'),
    (gen_random_uuid(), 'Hostel Room Issues', 'Room maintenance, facilities',
     (SELECT id FROM departments WHERE name = 'Hostel Administration'), 'MEDIUM'),
    (gen_random_uuid(), 'Mess / Food Quality', 'Food quality, hygiene, menu',
     (SELECT id FROM departments WHERE name = 'Hostel Administration'), 'HIGH');

-- Create a default super admin user (password: Admin@123 - BCrypt encoded)
INSERT INTO users (id, email, password_hash, full_name, role, is_active, is_verified) VALUES
    (gen_random_uuid(), 'admin@sccms.campus', '$2a$12$LJ3UlMmmEfXfRy8czklVOu5v8JlKHbhsKj.ZYdW6LbCVKH5K2Km.y', 'System Admin', 'SUPER_ADMIN', true, true);
