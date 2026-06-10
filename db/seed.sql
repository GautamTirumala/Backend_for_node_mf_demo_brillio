-- Create tables
CREATE TABLE IF NOT EXISTS accounts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  website VARCHAR(255),
  phone VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contacts (
  id SERIAL PRIMARY KEY,
  account_id INTEGER REFERENCES accounts(id) ON DELETE CASCADE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  title VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed Accounts
INSERT INTO accounts (name, industry, website, phone) VALUES
  ('Salesforce', 'Technology', 'https://salesforce.com', '+1-800-667-6389'),
  ('Infosys', 'IT Services', 'https://infosys.com', '+91-80-2852-0261'),
  ('Tata Consultancy Services', 'IT Services', 'https://tcs.com', '+91-22-6778-9999'),
  ('Wipro', 'Technology', 'https://wipro.com', '+91-80-2844-0011'),
  ('HCL Technologies', 'Technology', 'https://hcltech.com', '+91-120-6125000');

-- Seed Contacts for Salesforce
INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES
  (1, 'Marc', 'Benioff', 'marc.benioff@salesforce.com', '+1-415-901-7000', 'CEO'),
  (1, 'Parker', 'Harris', 'parker.harris@salesforce.com', '+1-415-901-7001', 'Co-Founder'),
  (1, 'Bret', 'Taylor', 'bret.taylor@salesforce.com', '+1-415-901-7002', 'CTO');

-- Seed Contacts for Infosys
INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES
  (2, 'Salil', 'Parekh', 'salil.parekh@infosys.com', '+91-80-2852-0001', 'CEO'),
  (2, 'Nilanjan', 'Roy', 'nilanjan.roy@infosys.com', '+91-80-2852-0002', 'CFO'),
  (2, 'Mohit', 'Joshi', 'mohit.joshi@infosys.com', '+91-80-2852-0003', 'President');

-- Seed Contacts for TCS
INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES
  (3, 'Rajesh', 'Gopinathan', 'rajesh.gopinathan@tcs.com', '+91-22-6778-0001', 'CEO'),
  (3, 'N G', 'Subramaniam', 'ng.subramaniam@tcs.com', '+91-22-6778-0002', 'COO'),
  (3, 'Samir', 'Seksaria', 'samir.seksaria@tcs.com', '+91-22-6778-0003', 'CFO');

-- Seed Contacts for Wipro
INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES
  (4, 'Thierry', 'Delaporte', 'thierry.delaporte@wipro.com', '+91-80-2844-0001', 'CEO'),
  (4, 'Jatin', 'Dalal', 'jatin.dalal@wipro.com', '+91-80-2844-0002', 'CFO'),
  (4, 'Srini', 'Pallia', 'srini.pallia@wipro.com', '+91-80-2844-0003', 'President');

-- Seed Contacts for HCL
INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES
  (5, 'C Vijayakumar', 'HCL', 'cvk@hcltech.com', '+91-120-6125001', 'CEO'),
  (5, 'Prateek', 'Aggarwal', 'prateek.aggarwal@hcltech.com', '+91-120-6125002', 'CFO'),
  (5, 'Apparao', 'VV', 'apparao.vv@hcltech.com', '+91-120-6125003', 'CHRO');
