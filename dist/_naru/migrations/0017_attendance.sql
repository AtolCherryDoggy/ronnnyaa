-- Daily check-in (modules/events.ts). Days are Korean dates (UTC+9) as text.

-- One check-in per profile per day, each worth a coin.
CREATE TABLE attendance (
  profile_id TEXT NOT NULL REFERENCES profiles (id),
  day TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (profile_id, day)
);
