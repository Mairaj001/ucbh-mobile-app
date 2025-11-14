-- ===============================
-- Minimal seed data for UCBH App
-- ===============================

-- 1. Questions (EN/FR, categories)
insert into public.questionnaire (question_text_en, question_text_fr, category, sort_order)
values
  ( 'I like working with children.', 'J’aime travailler avec les enfants.', 'social', 10 ),
  ( 'I enjoy repairing and fixing machines.', 'J’aime réparer et entretenir des machines.', 'technical', 20 ),
  ( 'I prefer helping people in health-related issues.', 'Je préfère aider les gens dans les questions de santé.', 'health', 30 ),
  ( 'I like organizing events and activities.', 'J’aime organiser des événements et des activités.', 'organizational', 40 );

-- 2. Careers (TEER, bilingual descriptions, JSON responsibilities/education)
insert into public.careers (title_en, title_fr, description_en, description_fr, teer, responsibilities, education_requirements, job_outlook)
values
  ( 'Primary School Teacher',
    'Enseignant(e) au primaire',
    'Guide and teach children in elementary school settings.',
    'Guider et enseigner aux enfants dans un cadre scolaire primaire.',
    1,
    '["Teaching","Classroom management","Lesson planning"]'::jsonb,
    '["Bachelor of Education","Provincial certification"]'::jsonb,
    'very_good'
  ),
  ( 'Automotive Service Technician',
    'Technicien(ne) en mécanique automobile',
    'Diagnose, repair, and maintain motor vehicles.',
    'Diagnostiquer, réparer et entretenir des véhicules automobiles.',
    3,
    '["Diagnostics","Repair","Maintenance"]'::jsonb,
    '["Apprenticeship","Trade certification"]'::jsonb,
    'good'
  ),
  ( 'Registered Nurse',
    'Infirmier(ère) autorisé(e)',
    'Provide care and health advice to patients in hospitals or clinics.',
    'Fournir des soins et des conseils de santé aux patients dans des hôpitaux ou des cliniques.',
    1,
    '["Patient care","Health education","Medication administration"]'::jsonb,
    '["Bachelor of Nursing","Provincial registration"]'::jsonb,
    'excellent'
  ),
  ( 'Event Coordinator',
    'Coordonnateur(trice) d’événements',
    'Plan and organize corporate, community, or cultural events.',
    'Planifier et organiser des événements corporatifs, communautaires ou culturels.',
    2,
    '["Event planning","Budgeting","Client coordination"]'::jsonb,
    '["Diploma or certificate in event management","On-the-job training"]'::jsonb,
    'fair'
  );

-- 3. Education Pathways (linked to careers)
insert into public.education_pathways (career_id, program_name, institution_name, location, duration, link)
values
  ( 1, 'Bachelor of Education', 'University of Toronto', 'Toronto, ON', '4 years', 'https://www.oise.utoronto.ca/bed' ),
  ( 2, 'Automotive Service Technician Apprenticeship', 'BCIT', 'Burnaby, BC', '4 years (apprenticeship)', 'https://www.bcit.ca/programs/automotive-service-technician-apprenticeship/' ),
  ( 3, 'Bachelor of Science in Nursing', 'McGill University', 'Montreal, QC', '4 years', 'https://www.mcgill.ca/nursing/' ),
  ( 4, 'Event Management Certificate', 'George Brown College', 'Toronto, ON', '1 year', 'https://www.georgebrown.ca/programs/event-management-certificate' );

-- 4. Career Mapping (link questions to careers with weights)
-- Question 1 (children) → Teacher, Nurse (higher weight to teacher)
insert into public.career_mapping (question_id, career_id, weight) values
  (1, 1, 3), -- Teacher
  (1, 3, 1); -- Nurse

-- Question 2 (machines) → Automotive Tech
insert into public.career_mapping (question_id, career_id, weight) values
  (2, 2, 3);

-- Question 3 (health helping) → Nurse
insert into public.career_mapping (question_id, career_id, weight) values
  (3, 3, 3);

-- Question 4 (organizing events) → Event Coordinator
insert into public.career_mapping (question_id, career_id, weight) values
  (4, 4, 3);
