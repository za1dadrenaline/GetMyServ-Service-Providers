-- Optional fixture to reproduce the query using the assessment's 10 samples.
-- PostgreSQL-compatible SQL; the temporary table is session-local.
CREATE TEMP TABLE providers (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(40) NOT NULL,
  city VARCHAR(60) NOT NULL
);

INSERT INTO providers (id, name, category, city) VALUES
  (1, 'Blue Harbor Cleaning', 'Cleaning', 'Dubai'),
  (2, 'ClearFlow Plumbing', 'Plumbing', 'Abu Dhabi'),
  (3, 'Bright Circuit Services', 'Electrical', 'Dubai'),
  (4, 'Coolpoint AC Care', 'AC Repair', 'Sharjah'),
  (5, 'Fresh Coat Studio', 'Painting', 'Ajman'),
  (6, 'Palm Breeze Cleaning', 'Cleaning', 'Abu Dhabi'),
  (7, 'Copperline Plumbing', 'Plumbing', 'Dubai'),
  (8, 'Northstar Electrical', 'Electrical', 'Sharjah'),
  (9, 'Oasis Cooling', 'AC Repair', 'Abu Dhabi'),
  (10, 'Canvas Home Painting', 'Painting', 'Dubai');

-- Required query: count providers grouped by city.
SELECT
  city,
  COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;
