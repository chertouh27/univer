-- Sample data (fictional)
INSERT INTO departments (name, description) VALUES
('Computer Science', 'Programming, networks, databases and artificial intelligence.'),
('Petroleum Engineering', 'Reservoir engineering, drilling and hydrocarbon production.'),
('Electrical Engineering', 'Power systems, electronics and automation.'),
('Economics and Management', 'Finance, accounting and business management.');

INSERT INTO announcements (title, content, department_id) VALUES
('Welcome to the new academic year', 'Classes start on September 21. Check your timetable on the notice board.', NULL),
('First semester exams', 'Exams will take place from January 10 to January 21.', 1),
('Field trip to a drilling site', 'Second-year students: registration is open until December 15.', 2),
('Library opening hours', 'The central library is open from 8:00 to 18:00, Sunday to Thursday.', NULL);
