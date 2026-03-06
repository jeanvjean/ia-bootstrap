INSERT INTO users (name, email, password)
VALUES
  ('John Doe', 'john.doe@example.com', 'hashed_password_1'),
  ('Jane Smith', 'jane.smith@example.com', 'hashed_password_2'),
  ('Michael Johnson', 'michael.johnson@example.com', 'hashed_password_3'),
  ('Emily Davis', 'emily.davis@example.com', 'hashed_password_4'),
  ('David Wilson', 'david.wilson@example.com', 'hashed_password_5'),
  ('Sarah Brown', 'sarah.brown@example.com', 'hashed_password_6'),
  ('Chris Taylor', 'chris.taylor@example.com', 'hashed_password_7'),
  ('Olivia Anderson', 'olivia.anderson@example.com', 'hashed_password_8'),
  ('Daniel Thomas', 'daniel.thomas@example.com', 'hashed_password_9'),
  ('Sophia Martin', 'sophia.martin@example.com', 'hashed_password_10')
ON CONFLICT (email) DO NOTHING;
