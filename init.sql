CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY,
  first_name text,
  last_name text,
  age int,
  created_at timestamptz DEFAULT now()
);

INSERT INTO users (first_name, last_name, age)
VALUES ('John', 'Brown', 32),
       ('Lisa', 'Swan', 20),
       ('Mo', 'Samson', 35);
