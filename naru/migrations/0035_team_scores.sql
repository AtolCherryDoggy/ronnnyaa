-- The three teams' scores on the scoreboard (modules/scores.ts), written by
-- the staff. `glyph` is what the team's tile shows.
CREATE TABLE team_scores (
  team TEXT PRIMARY KEY,
  glyph TEXT NOT NULL,
  name TEXT NOT NULL,
  position INTEGER NOT NULL,
  score INTEGER NOT NULL DEFAULT 0 CHECK (score BETWEEN -999 AND 9999),
  updated_at INTEGER,
  updated_by TEXT
);

INSERT INTO team_scores (team, glyph, name, position) VALUES
  ('man', '만', '팀 만', 0),
  ('sak', '삭', '팀 삭', 1),
  ('tong', '통', '팀 통', 2);
