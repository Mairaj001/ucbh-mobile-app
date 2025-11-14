-- Sample Data for UCBH Career Guidance App
-- Based on the UCBH Test Orientation Document

-- 1. Insert sample questionnaire questions (Part 1: Interest Assessment)
INSERT INTO public.questionnaire (question_text_en, question_text_fr, category, sort_order, image_url) VALUES
-- Social/Human Services Category
('I like working with children.', 'J''aime travailler avec les enfants.', 'social', 10, 'https://images.unsplash.com/photo-1585432959431-655818b6ca34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like listening to others and helping them.', 'J''aime écouter les autres et les aider.', 'social', 20, 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like supporting elderly people.', 'J''aime accompagner des personnes âgées.', 'social', 30, 'https://images.unsplash.com/photo-1623764410283-b45aeaacfd5c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like leading groups or workshops.', 'J''aime animer des groupes ou des ateliers.', 'social', 40, 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- Technical/Mechanical Category  
('I like understanding how machines work.', 'J''aime comprendre le fonctionnement des machines.', 'technical', 50, 'https://images.unsplash.com/photo-1723022208597-a641bdadf60c?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like taking things apart and fixing them.', 'J''aime démonter et réparer des objets.', 'technical', 60, 'https://images.unsplash.com/photo-1521798604188-0d6595d6d6ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like building things with my hands.', 'J''aime utiliser mes mains pour construire.', 'technical', 70, 'https://images.unsplash.com/photo-1497219055242-93359eeed651?q=80&w=1749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like driving heavy vehicles.', 'J''aime conduire des véhicules lourds.', 'technical', 80, 'https://images.unsplash.com/photo-1633155565182-16c06ed45ec5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- Outdoor/Environmental Category
('I like working outdoors.', 'J''aime travailler à l''extérieur.', 'outdoor', 90, 'https://images.unsplash.com/photo-1500058504985-a3bbdb0a7781?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like taking care of plants or animals.', 'J''aime m''occuper de plantes ou d''animaux.', 'outdoor', 100, 'https://images.unsplash.com/photo-1610924057651-3620aa80d9fa?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like observing seasonal changes.', 'J''aime observer les changements des saisons.', 'outdoor', 110, 'https://images.unsplash.com/photo-1686852340439-34d2bdfb6f5f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like participating in environmental projects.', 'J''aime participer à des projets liés à l''environnement.', 'outdoor', 120, 'https://images.unsplash.com/photo-1656935844615-7ae65a58e140?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- Creative/Artistic Category
('I like drawing, creating or decorating.', 'J''aime dessiner, créer ou décorer.', 'creative', 130, 'https://images.unsplash.com/photo-1605627079912-97c3810a11a4?q=80&w=1107&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like cooking and inventing recipes.', 'J''aime cuisiner et inventer des recettes.', 'creative', 140, 'https://images.unsplash.com/photo-1514986888952-8cd320577b68?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like designing websites.', 'J''aime concevoir des sites internet.', 'creative', 150, 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?q=80&w=1524&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like creating videos, podcasts or digital content.', 'J''aime créer des vidéos, des podcasts ou du contenu numérique.', 'creative', 160, 'https://images.unsplash.com/photo-1664277497084-92c27082bc08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- Logic/IT/Health Interests mapped to allowed categories
('I like solving puzzles or logic problems.', 'J''aime résoudre des énigmes ou des problèmes logiques.', 'cybersecurity', 170, 'https://images.unsplash.com/photo-1601987177651-8edfe6c20009?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like doing research.', 'J''aime faire des recherches.', 'it_network', 180, 'https://images.unsplash.com/photo-1694160744870-b9ffb741eab1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like understanding how the human body works.', 'J''aime comprendre comment fonctionne le corps humain.', 'health', 190, 'https://images.unsplash.com/photo-1530213786676-41ad9f7736f6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- Organizational/Administrative Category
('I like organizing, planning, and sorting information.', 'J''aime organiser, planifier, classer des informations.', 'organizational', 200, 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like managing projects or budgets.', 'J''aime gérer des projets ou des budgets.', 'organizational', 210, 'https://images.unsplash.com/photo-1743385779313-ac03bb0f997b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like coordinating teams or events.', 'J''aime coordonner des équipes ou des événements.', 'organizational', 220, 'https://images.unsplash.com/photo-1730791981332-025f648cc719?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like following clear procedures.', 'J''aime suivre des procédures claires.', 'organizational', 230, 'https://images.unsplash.com/photo-1603735197568-170adafe8eb9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('I like working in a structured environment.', 'J''aime travailler dans un environnement structuré.', 'organizational', 240, 'https://images.unsplash.com/photo-1646215993316-c98f642303ce?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')

ON CONFLICT (question_text_en) DO NOTHING;

-- 2. Insert sample careers based on UCBH test document
INSERT INTO public.careers (title_en, title_fr, description_en, description_fr, teer, responsibilities, education_requirements, job_outlook, image_url) VALUES

-- TEER 2 Careers (Technical/Skilled Trades)
('Automotive Mechanic', 'Mécanicien(ne) automobile', 
 'You diagnose and repair vehicles using specialized tools.', 
 'Tu diagnostiques et répares des véhicules à l''aide d''outils spécialisés.', 
 2, 
 '["Diagnose mechanical problems", "Repair and maintain vehicles", "Use specialized diagnostic equipment", "Follow safety procedures"]',
 '["High school diploma", "Automotive service technician program", "Apprenticeship training", "Professional certification"]',
 'good', 'https://images.unsplash.com/photo-1708449474154-e76585464b5e?q=80&w=1634&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Cook', 'Cuisinier(ère)', 
 'You prepare meals in a professional kitchen and follow hygiene standards.', 
 'Tu prépares des repas dans une cuisine professionnelle et respectes les normes d''hygiène.', 
 3, 
 '["Prepare and cook food", "Maintain kitchen cleanliness", "Follow food safety regulations", "Work in fast-paced environment"]',
 '["High school diploma", "Culinary arts program", "Food safety certification", "On-the-job training"]',
 'good', 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Carpenter', 'Charpentier(ère)', 
 'You build and repair wooden or composite structures.', 
 'Tu construis et répares des structures en bois ou en matériaux composites.', 
 2, 
 '["Read blueprints and plans", "Cut and shape wood materials", "Install frameworks and structures", "Use hand and power tools"]',
 '["High school diploma", "Carpentry apprenticeship", "Trade school program", "Safety training"]',
 'good', 'https://images.unsplash.com/photo-1595844730298-b960ff98fee0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Plumber', 'Plombier(ère)', 
 'You install and repair plumbing systems (water, gas, heating).', 
 'Tu installes et répares les systèmes de plomberie (eau, gaz, chauffage).', 
 2, 
 '["Install pipes and fixtures", "Repair leaks and blockages", "Read technical drawings", "Ensure code compliance"]',
 '["High school diploma", "Plumbing apprenticeship", "Technical training", "Licensing requirements"]',
 'good', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- TEER 1 Professional Careers
('Primary School Teacher', 'Enseignant(e) au primaire', 
 'You guide children in their learning. You teach basic subjects and support their overall development.', 
 'Tu accompagnes des enfants dans leur apprentissage. Tu enseignes les matières de base et contribues à leur développement global.', 
 1, 
 '["Plan and deliver lessons", "Assess student progress", "Manage classroom behavior", "Communicate with parents"]',
 '["Bachelor''s degree in Education", "Teacher training program", "Provincial teaching license", "Continuous professional development"]',
 'good', 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Nurse', 'Infirmier(ère)', 
 'You provide medical care, monitor patients'' health and work as part of a professional team.', 
 'Tu fournis des soins médicaux, surveilles l''état de santé des patients et travailles en équipe avec d''autres professionnels.', 
 1, 
 '["Provide patient care", "Administer medications", "Monitor vital signs", "Collaborate with healthcare team"]',
 '["Bachelor''s degree in Nursing", "Clinical training", "Professional licensing", "Continuing education"]',
 'good', 'https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?q=80&w=1083&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Web Developer', 'Développeur(euse) web', 
 'You design websites and digital applications.', 
 'Tu conçois des sites internet et applications numériques.', 
 1, 
 '["Write and test code", "Design user interfaces", "Troubleshoot technical issues", "Collaborate with design teams"]',
 '["Bachelor''s degree in Computer Science", "Web development bootcamp", "Programming certifications", "Portfolio of projects"]',
 'good', 'https://images.unsplash.com/photo-1600695268275-1a6468700bd5?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Cybersecurity Analyst', 'Analyste en cybersécurité', 
 'You protect computer systems from intrusions and cyberattacks.', 
 'Tu protèges les systèmes informatiques contre les intrusions et les attaques.', 
 1, 
 '["Monitor security threats", "Implement security measures", "Investigate security breaches", "Develop security policies"]',
 '["Bachelor''s degree in IT/Computer Science", "Security certifications", "Cybersecurity training", "Continuous learning"]',
 'good', 'https://images.unsplash.com/photo-1573166717911-d3625658b6f7?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- TEER 2-3 Support Careers  
('Personal Support Worker', 'Préposé(e) aux bénéficiaires', 
 'You assist elderly or ill individuals with daily care tasks.', 
 'Tu aides les personnes âgées ou malades dans leurs soins quotidiens.', 
 3, 
 '["Assist with personal care", "Help with daily activities", "Provide emotional support", "Follow care plans"]',
 '["High school diploma", "Personal Support Worker program", "First aid certification", "Compassionate care training"]',
 'good', 'https://images.unsplash.com/photo-1573495804664-b1c0849525af?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Pharmacy Technician', 'Technicien(ne) en pharmacie', 
 'You prepare and dispense medications under the supervision of a pharmacist.', 
 'Tu prépares et distribues des médicaments sous la supervision d''un pharmacien.', 
 2, 
 '["Prepare medications", "Maintain inventory", "Process prescriptions", "Provide customer service"]',
 '["High school diploma", "Pharmacy technician program", "Professional certification", "Continuing education"]',
 'good', 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Network Technician', 'Technicien(ne) en réseau', 
 'You install, configure and troubleshoot computer networks.', 
 'Tu installes, configures et dépannes des réseaux informatiques.', 
 2, 
 '["Install network equipment", "Configure network settings", "Troubleshoot connectivity issues", "Maintain network security"]',
 '["High school diploma", "Network technology program", "Industry certifications", "Technical training"]',
 'good', 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Truck Driver', 'Chauffeur(euse) de camion', 
 'You transport goods over long distances across Canada.', 
 'Tu transportes des marchandises sur de longues distances à travers le Canada.', 
 3, 
 '["Drive commercial vehicles safely", "Load and unload cargo", "Complete delivery documentation", "Follow traffic regulations"]',
 '["High school diploma", "Commercial driver''s license", "Defensive driving course", "Safety training"]',
 'good', 'https://images.unsplash.com/photo-1551913363-3ee43854c682?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Social Worker', 'Travailleur(euse) social(e)', 
 'You help individuals or families cope with personal or social difficulties.', 
 'Tu aides des individus ou familles à surmonter des difficultés sociales ou personnelles.', 
 1, 
 '["Assess client needs", "Develop support plans", "Provide counseling services", "Connect clients to resources"]',
 '["Bachelor''s degree in Social Work", "Field placement experience", "Professional registration", "Ongoing training"]',
 'good', 'https://images.unsplash.com/photo-1484863137850-59afcfe05386?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Graphic Designer', 'Designer graphique', 
 'You design visuals for web, print, or social media.', 
 'Tu conçois des visuels pour le web, les imprimés ou les médias sociaux.', 
 2, 
 '["Create visual designs", "Use design software", "Collaborate with clients", "Meet project deadlines"]',
 '["Diploma in Graphic Design", "Portfolio development", "Software proficiency", "Creative training"]',
 'fair', 'https://images.unsplash.com/photo-1613909207039-6b173b755cc1?q=80&w=1547&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Administrative Assistant', 'Adjoint(e) administratif(ve)', 
 'You support a team by handling office management tasks.', 
 'Tu soutiens une équipe en effectuant des tâches de gestion de bureau.', 
 3, 
 '["Manage correspondence", "Schedule appointments", "Maintain records", "Provide administrative support"]',
 '["High school diploma", "Office administration program", "Computer skills training", "Communication skills"]',
 'fair', 'https://images.unsplash.com/photo-1565828052994-aa2276b131a0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Horticulturist', 'Horticulteur(trice)', 
 'You grow and maintain plants in greenhouses or green spaces.', 
 'Tu cultives et entretiens des plantes dans des serres ou espaces verts.', 
 2, 
 '["Plant and care for crops", "Monitor plant health", "Operate greenhouse equipment", "Apply fertilizers and pesticides"]',
 '["High school diploma", "Horticulture program", "Plant science training", "Safety certifications"]',
 'fair', 'https://images.unsplash.com/photo-1597206830079-126c1202d456?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

('Sales Representative', 'Représentant(e) des ventes', 
 'You offer products or services to clients and close sales.', 
 'Tu proposes des produits ou services aux clients et conclus des ventes.', 
 3, 
 '["Contact potential customers", "Present products/services", "Negotiate sales agreements", "Maintain client relationships"]',
 '["High school diploma", "Sales training program", "Product knowledge training", "Communication skills"]',
 'good', 'https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')

ON CONFLICT (title_en) DO NOTHING;

-- 3. Create career mapping (question to career weights)
-- This creates the relationship between questionnaire responses and career recommendations

-- Social/Human Services questions map to social careers
DO $$
DECLARE
    social_questions INTEGER[];
    social_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    -- Get social category question IDs
    SELECT array_agg(id) INTO social_questions 
    FROM public.questionnaire 
    WHERE category = 'social';
    
    -- Get social-oriented career IDs
    SELECT array_agg(id) INTO social_careers 
    FROM public.careers 
    WHERE title_en IN ('Primary School Teacher', 'Personal Support Worker', 'Social Worker', 'Nurse');
    
    -- Create mappings with high weights for matching interests
    FOREACH q_id IN ARRAY social_questions
    LOOP
        FOREACH c_id IN ARRAY social_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Technical questions map to technical careers
DO $$
DECLARE
    technical_questions INTEGER[];
    technical_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO technical_questions 
    FROM public.questionnaire 
    WHERE category = 'technical';
    
    SELECT array_agg(id) INTO technical_careers 
    FROM public.careers 
    WHERE title_en IN ('Automotive Mechanic', 'Carpenter', 'Plumber', 'Network Technician');
    
    FOREACH q_id IN ARRAY technical_questions
    LOOP
        FOREACH c_id IN ARRAY technical_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Creative questions map to creative careers
DO $$
DECLARE
    creative_questions INTEGER[];
    creative_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO creative_questions 
    FROM public.questionnaire 
    WHERE category = 'creative';
    
    SELECT array_agg(id) INTO creative_careers 
    FROM public.careers 
    WHERE title_en IN ('Cook', 'Web Developer', 'Graphic Designer');
    
    FOREACH q_id IN ARRAY creative_questions
    LOOP
        FOREACH c_id IN ARRAY creative_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Cybersecurity questions map to cybersecurity careers
DO $$
DECLARE
    cyber_questions INTEGER[];
    cyber_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO cyber_questions 
    FROM public.questionnaire 
    WHERE category = 'cybersecurity';
    
    SELECT array_agg(id) INTO cyber_careers 
    FROM public.careers 
    WHERE title_en IN ('Cybersecurity Analyst', 'Web Developer');
    
    FOREACH q_id IN ARRAY cyber_questions
    LOOP
        FOREACH c_id IN ARRAY cyber_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- IT Network questions map to IT/network careers
DO $$
DECLARE
    itn_questions INTEGER[];
    itn_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO itn_questions 
    FROM public.questionnaire 
    WHERE category = 'it_network';
    
    SELECT array_agg(id) INTO itn_careers 
    FROM public.careers 
    WHERE title_en IN ('Network Technician', 'Web Developer');
    
    FOREACH q_id IN ARRAY itn_questions
    LOOP
        FOREACH c_id IN ARRAY itn_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Health questions map to health careers
DO $$
DECLARE
    health_questions INTEGER[];
    health_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO health_questions 
    FROM public.questionnaire 
    WHERE category = 'health';
    
    SELECT array_agg(id) INTO health_careers 
    FROM public.careers 
    WHERE title_en IN ('Nurse', 'Pharmacy Technician', 'Personal Support Worker');
    
    FOREACH q_id IN ARRAY health_questions
    LOOP
        FOREACH c_id IN ARRAY health_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Organizational questions map to administrative careers
DO $$
DECLARE
    org_questions INTEGER[];
    org_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO org_questions 
    FROM public.questionnaire 
    WHERE category = 'organizational';
    
    SELECT array_agg(id) INTO org_careers 
    FROM public.careers 
    WHERE title_en IN ('Administrative Assistant', 'Sales Representative', 'Primary School Teacher');
    
    FOREACH q_id IN ARRAY org_questions
    LOOP
        FOREACH c_id IN ARRAY org_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 2)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Outdoor questions map to outdoor careers  
DO $$
DECLARE
    outdoor_questions INTEGER[];
    outdoor_careers INTEGER[];
    q_id INTEGER;
    c_id INTEGER;
BEGIN
    SELECT array_agg(id) INTO outdoor_questions 
    FROM public.questionnaire 
    WHERE category = 'outdoor';
    
    SELECT array_agg(id) INTO outdoor_careers 
    FROM public.careers 
    WHERE title_en IN ('Horticulturist', 'Truck Driver', 'Carpenter');
    
    FOREACH q_id IN ARRAY outdoor_questions
    LOOP
        FOREACH c_id IN ARRAY outdoor_careers
        LOOP
            INSERT INTO public.career_mapping (question_id, career_id, weight) 
            VALUES (q_id, c_id, 3)
            ON CONFLICT (question_id, career_id) DO NOTHING;
        END LOOP;
    END LOOP;
END
$$;

-- Add cross-pollination with lower weights (careers that might appeal to multiple interest types)
INSERT INTO public.career_mapping (question_id, career_id, weight)
SELECT q.id, c.id, 1
FROM public.questionnaire q, public.careers c
WHERE NOT EXISTS (
    SELECT 1 FROM public.career_mapping cm 
    WHERE cm.question_id = q.id AND cm.career_id = c.id
)
ON CONFLICT (question_id, career_id) DO NOTHING;

-- 4. Add sample education pathways for some careers
INSERT INTO public.education_pathways (career_id, program_name, institution_name, location, duration, link) VALUES
((SELECT id FROM public.careers WHERE title_en = 'Automotive Mechanic' LIMIT 1), 
 'Automotive Service Technician', 'Georgian College', 'Barrie, ON', '2 years', 'https://www.georgiancollege.ca'),
 
((SELECT id FROM public.careers WHERE title_en = 'Cook' LIMIT 1), 
 'Culinary Management', 'George Brown College', 'Toronto, ON', '2 years', 'https://www.georgebrown.ca'),
 
((SELECT id FROM public.careers WHERE title_en = 'Web Developer' LIMIT 1), 
 'Computer Programming', 'Seneca College', 'Toronto, ON', '3 years', 'https://www.senecacollege.ca'),
 
((SELECT id FROM public.careers WHERE title_en = 'Nurse' LIMIT 1), 
 'Bachelor of Science in Nursing', 'University of Toronto', 'Toronto, ON', '4 years', 'https://www.utoronto.ca'),

((SELECT id FROM public.careers WHERE title_en = 'Primary School Teacher' LIMIT 1), 
 'Bachelor of Education', 'York University', 'Toronto, ON', '4 years', 'https://www.yorku.ca')

ON CONFLICT DO NOTHING;

-- Show completion message
DO $$
BEGIN
    RAISE NOTICE 'UCBH sample data has been successfully seeded!';
    RAISE NOTICE 'Questions inserted: %', (SELECT COUNT(*) FROM public.questionnaire);
    RAISE NOTICE 'Careers inserted: %', (SELECT COUNT(*) FROM public.careers);
    RAISE NOTICE 'Career mappings created: %', (SELECT COUNT(*) FROM public.career_mapping);
    RAISE NOTICE 'Education pathways added: %', (SELECT COUNT(*) FROM public.education_pathways);
END
$$;
