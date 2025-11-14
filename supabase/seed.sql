-- ===============================
-- UCBH Career Guidance App - Seed Data
-- ===============================
-- This file contains initial data for testing and development

-- Clear existing data (in correct order due to foreign key constraints)
truncate table public.career_mapping cascade;
truncate table public.education_pathways cascade;
truncate table public.responses cascade;
truncate table public.user_results cascade;
truncate table public.export_jobs cascade;
truncate table public.careers cascade;
truncate table public.questionnaire cascade;

-- ---------- QUESTIONNAIRE DATA ----------
-- Sample bilingual questions across different categories

insert into public.questionnaire (question_text_en, question_text_fr, category, sort_order)
values
  -- Social category
  ('I like working with children.', 'J''aime travailler avec les enfants.', 'social', 10),
  ('I enjoy helping people solve their problems.', 'J''aime aider les gens à résoudre leurs problèmes.', 'social', 20),
  ('I prefer working in teams rather than alone.', 'Je préfère travailler en équipe plutôt que seul(e).', 'social', 30),
  
  -- Technical category
  ('I enjoy repairing and fixing machines.', 'J''aime réparer et entretenir des machines.', 'technical', 40),
  ('I like taking things apart to understand how they work.', 'J''aime démonter des objets pour comprendre leur fonctionnement.', 'technical', 50),
  ('I am comfortable using complex tools and equipment.', 'Je suis à l''aise avec l''utilisation d''outils et d''équipements complexes.', 'technical', 60),
  
  -- Health category
  ('I prefer helping people in health-related issues.', 'Je préfère aider les gens dans les questions de santé.', 'health', 70),
  ('I am comfortable dealing with medical situations.', 'Je suis à l''aise face aux situations médicales.', 'health', 80),
  ('I enjoy learning about the human body and health.', 'J''aime apprendre sur le corps humain et la santé.', 'health', 90),
  
  -- Organizational category
  ('I like organizing events and activities.', 'J''aime organiser des événements et des activités.', 'organizational', 100),
  ('I enjoy planning and coordinating projects.', 'J''aime planifier et coordonner des projets.', 'organizational', 110),
  ('I am good at managing schedules and deadlines.', 'Je suis bon(ne) pour gérer les horaires et les échéances.', 'organizational', 120),
  
  -- Creative category
  ('I enjoy creating art, music, or writing.', 'J''aime créer de l''art, de la musique ou écrire.', 'creative', 130),
  ('I like designing and decorating spaces.', 'J''aime concevoir et décorer des espaces.', 'creative', 140),
  ('I prefer jobs that allow creative expression.', 'Je préfère les emplois qui permettent l''expression créative.', 'creative', 150),
  
  -- IT/Network category
  ('I enjoy working with computers and technology.', 'J''aime travailler avec les ordinateurs et la technologie.', 'it_network', 160),
  ('I like solving technical problems and troubleshooting.', 'J''aime résoudre les problèmes techniques et dépanner.', 'it_network', 170),
  ('I am interested in programming and software development.', 'Je m''intéresse à la programmation et au développement logiciel.', 'it_network', 180);

-- ---------- CAREERS DATA ----------
-- Sample careers with bilingual descriptions and TEER levels

insert into public.careers (title_en, title_fr, description_en, description_fr, teer, responsibilities, education_requirements, job_outlook)
values
  -- TEER 1 careers (University degree level)
  (
    'Primary School Teacher',
    'Enseignant(e) au primaire',
    'Guide and teach children in elementary school settings, develop lesson plans, and assess student progress.',
    'Guider et enseigner aux enfants dans un cadre scolaire primaire, élaborer des plans de cours et évaluer les progrès des élèves.',
    1,
    '["Teaching", "Classroom management", "Lesson planning", "Student assessment", "Parent communication"]'::jsonb,
    '["Bachelor of Education", "Provincial teaching certification", "Criminal background check"]'::jsonb,
    'very_good'
  ),
  (
    'Registered Nurse',
    'Infirmier(ère) autorisé(e)',
    'Provide care and health advice to patients in hospitals, clinics, or community settings.',
    'Fournir des soins et des conseils de santé aux patients dans des hôpitaux, des cliniques ou des milieux communautaires.',
    1,
    '["Patient care", "Health education", "Medication administration", "Medical procedures", "Documentation"]'::jsonb,
    '["Bachelor of Nursing", "Provincial nursing registration", "CPR certification"]'::jsonb,
    'excellent'
  ),
  (
    'Software Engineer',
    'Ingénieur(e) logiciel',
    'Design, develop, and maintain software applications and systems using various programming languages.',
    'Concevoir, développer et maintenir des applications et systèmes logiciels en utilisant divers langages de programmation.',
    1,
    '["Software development", "Code review", "System design", "Testing", "Documentation"]'::jsonb,
    '["Bachelor''s degree in Computer Science or related field", "Programming experience", "Portfolio of projects"]'::jsonb,
    'excellent'
  ),
  
  -- TEER 2 careers (College diploma/apprenticeship level)
  (
    'Event Coordinator',
    'Coordonnateur(trice) d''événements',
    'Plan and organize corporate, community, or cultural events from conception to completion.',
    'Planifier et organiser des événements corporatifs, communautaires ou culturels de la conception à la réalisation.',
    2,
    '["Event planning", "Budget management", "Client coordination", "Vendor relations", "Timeline management"]'::jsonb,
    '["Diploma in event management", "Certificate in hospitality", "On-the-job training"]'::jsonb,
    'fair'
  ),
  (
    'Graphic Designer',
    'Concepteur(trice) graphique',
    'Create visual concepts and designs for various media including print, digital, and multimedia.',
    'Créer des concepts visuels et des designs pour divers médias incluant l''impression, le numérique et le multimédia.',
    2,
    '["Design creation", "Client consultation", "Software proficiency", "Brand development", "Project management"]'::jsonb,
    '["Diploma in graphic design", "Portfolio", "Adobe Creative Suite proficiency"]'::jsonb,
    'good'
  ),
  
  -- TEER 3 careers (College diploma/apprenticeship level)
  (
    'Automotive Service Technician',
    'Technicien(ne) en mécanique automobile',
    'Diagnose, repair, and maintain motor vehicles using specialized tools and equipment.',
    'Diagnostiquer, réparer et entretenir des véhicules automobiles en utilisant des outils et équipements spécialisés.',
    3,
    '["Vehicle diagnostics", "Repair and maintenance", "Parts replacement", "Customer service", "Safety inspections"]'::jsonb,
    '["Automotive technician apprenticeship", "Trade certification", "Driver''s license"]'::jsonb,
    'good'
  ),
  (
    'Network Technician',
    'Technicien(ne) réseau',
    'Install, maintain, and troubleshoot computer networks and telecommunications systems.',
    'Installer, maintenir et dépanner les réseaux informatiques et les systèmes de télécommunications.',
    3,
    '["Network installation", "Troubleshooting", "Equipment maintenance", "Technical support", "Documentation"]'::jsonb,
    '["College diploma in networking", "Industry certifications", "Technical training"]'::jsonb,
    'very_good'
  );

-- ---------- EDUCATION PATHWAYS ----------
-- Link education programs to careers

insert into public.education_pathways (career_id, program_name, institution_name, location, duration, link)
values
  -- Primary School Teacher pathways
  (1, 'Bachelor of Education (Elementary)', 'University of Toronto', 'Toronto, ON', '4 years', 'https://www.oise.utoronto.ca/bed'),
  (1, 'Bachelor of Education', 'University of British Columbia', 'Vancouver, BC', '4 years', 'https://teach.educ.ubc.ca/'),
  (1, 'Baccalauréat en enseignement préscolaire et primaire', 'Université de Montréal', 'Montréal, QC', '4 ans', 'https://admission.umontreal.ca/programmes/baccalaureat-en-enseignement-prescolaire-et-primaire/'),
  
  -- Registered Nurse pathways
  (2, 'Bachelor of Science in Nursing', 'McGill University', 'Montreal, QC', '4 years', 'https://www.mcgill.ca/nursing/'),
  (2, 'Bachelor of Nursing', 'University of Calgary', 'Calgary, AB', '4 years', 'https://nursing.ucalgary.ca/'),
  (2, 'Practical Nursing Diploma', 'NAIT', 'Edmonton, AB', '2 years', 'https://www.nait.ca/programs/practical-nurse'),
  
  -- Software Engineer pathways
  (3, 'Bachelor of Computer Science', 'University of Waterloo', 'Waterloo, ON', '4 years', 'https://uwaterloo.ca/computer-science/'),
  (3, 'Software Engineering Technology', 'Seneca College', 'Toronto, ON', '3 years', 'https://www.senecacollege.ca/programs/fulltime/CPA.html'),
  (3, 'Computer Programming and Analysis', 'George Brown College', 'Toronto, ON', '3 years', 'https://www.georgebrown.ca/programs/computer-programming-and-analysis-program-t177'),
  
  -- Event Coordinator pathways
  (4, 'Event Management Certificate', 'George Brown College', 'Toronto, ON', '1 year', 'https://www.georgebrown.ca/programs/event-management-certificate'),
  (4, 'Hospitality and Tourism Management', 'SAIT', 'Calgary, AB', '2 years', 'https://www.sait.ca/programs-and-courses/diplomas/hospitality-and-tourism-management'),
  
  -- Graphic Designer pathways
  (5, 'Graphic Design Diploma', 'Sheridan College', 'Oakville, ON', '3 years', 'https://www.sheridancollege.ca/programs/bachelor-of-design'),
  (5, 'Visual Communication Design', 'Emily Carr University', 'Vancouver, BC', '4 years', 'https://www.ecuad.ca/academics/undergraduate/bachelor-of-design/visual-communication-design'),
  
  -- Automotive Service Technician pathways
  (6, 'Automotive Service Technician Apprenticeship', 'BCIT', 'Burnaby, BC', '4 years (apprenticeship)', 'https://www.bcit.ca/programs/automotive-service-technician-apprenticeship/'),
  (6, 'Motive Power Technician', 'SAIT', 'Calgary, AB', '2 years + apprenticeship', 'https://www.sait.ca/programs-and-courses/certificates/motive-power-technician'),
  
  -- Network Technician pathways
  (7, 'Computer Network Technician', 'Centennial College', 'Toronto, ON', '2 years', 'https://www.centennialcollege.ca/programs-courses/full-time/computer-network-technician/'),
  (7, 'Information and Communications Technology', 'Red River College', 'Winnipeg, MB', '2 years', 'https://www.rrc.ca/programs/information-and-communications-technology/');

-- ---------- CAREER MAPPING ----------
-- Link questions to careers with weights (higher weight = stronger connection)

insert into public.career_mapping (question_id, career_id, weight) values
  -- Social questions mapping
  (1, 1, 5),  -- Children -> Primary Teacher (very strong)
  (1, 2, 2),  -- Children -> Nurse (moderate)
  (2, 1, 3),  -- Helping people -> Primary Teacher (strong)
  (2, 2, 4),  -- Helping people -> Nurse (very strong)
  (2, 4, 2),  -- Helping people -> Event Coordinator (moderate)
  (3, 1, 3),  -- Teamwork -> Primary Teacher (strong)
  (3, 4, 4),  -- Teamwork -> Event Coordinator (very strong)
  (3, 5, 3),  -- Teamwork -> Graphic Designer (strong)
  
  -- Technical questions mapping
  (4, 6, 5),  -- Machines -> Automotive Tech (very strong)
  (4, 7, 3),  -- Machines -> Network Tech (strong)
  (5, 6, 4),  -- Taking apart -> Automotive Tech (very strong)
  (5, 3, 3),  -- Taking apart -> Software Engineer (strong)
  (5, 7, 4),  -- Taking apart -> Network Tech (very strong)
  (6, 6, 4),  -- Complex tools -> Automotive Tech (very strong)
  (6, 7, 4),  -- Complex tools -> Network Tech (very strong)
  (6, 2, 2),  -- Complex tools -> Nurse (moderate)
  
  -- Health questions mapping
  (7, 2, 5),  -- Health issues -> Nurse (very strong)
  (8, 2, 4),  -- Medical situations -> Nurse (very strong)
  (9, 2, 4),  -- Human body -> Nurse (very strong)
  
  -- Organizational questions mapping
  (10, 4, 5), -- Organizing events -> Event Coordinator (very strong)
  (10, 1, 2), -- Organizing events -> Primary Teacher (moderate)
  (11, 4, 4), -- Planning projects -> Event Coordinator (very strong)
  (11, 3, 3), -- Planning projects -> Software Engineer (strong)
  (11, 5, 3), -- Planning projects -> Graphic Designer (strong)
  (12, 4, 4), -- Managing schedules -> Event Coordinator (very strong)
  (12, 1, 3), -- Managing schedules -> Primary Teacher (strong)
  
  -- Creative questions mapping
  (13, 5, 5), -- Creating art -> Graphic Designer (very strong)
  (13, 1, 2), -- Creating art -> Primary Teacher (moderate)
  (14, 5, 4), -- Designing spaces -> Graphic Designer (very strong)
  (14, 4, 2), -- Designing spaces -> Event Coordinator (moderate)
  (15, 5, 4), -- Creative expression -> Graphic Designer (very strong)
  (15, 1, 2), -- Creative expression -> Primary Teacher (moderate)
  
  -- IT/Network questions mapping
  (16, 3, 5), -- Computers/tech -> Software Engineer (very strong)
  (16, 7, 4), -- Computers/tech -> Network Tech (very strong)
  (17, 3, 4), -- Technical problems -> Software Engineer (very strong)
  (17, 7, 5), -- Technical problems -> Network Tech (very strong)
  (17, 6, 3), -- Technical problems -> Automotive Tech (strong)
  (18, 3, 5), -- Programming -> Software Engineer (very strong)
  (18, 7, 2); -- Programming -> Network Tech (moderate)
