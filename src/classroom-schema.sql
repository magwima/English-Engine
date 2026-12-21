-- Psotek Classroom: tables in the same D1 database ("psotek"). Every table name starts with cl_
-- so it never clashes with the old account tables (which the daily cron empties).
-- Safe to run more than once:  npx wrangler d1 execute psotek --remote --file src/classroom-schema.sql
-- Times are milliseconds since 1970 (UTC). Dates a person picks (taught on, due on) are 'YYYY-MM-DD' text.

-- Sign-in sessions for the classroom. role = 'teacher' (student_id is NULL) or 'student'.
CREATE TABLE IF NOT EXISTS cl_sessions (
  token_hash TEXT PRIMARY KEY,      -- only a hash of the sign-in cookie is stored
  role TEXT NOT NULL CHECK (role IN ('teacher','student')),
  student_id TEXT,
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_sessions_student ON cl_sessions(student_id);

-- Wrong personal keys, to slow down guessing (only a hash of the address is kept, for 15 minutes).
CREATE TABLE IF NOT EXISTS cl_key_fails (
  ip_hash TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_key_fails_ip ON cl_key_fails(ip_hash, at);

-- Levels A1–C2 (fixed list, filled below).
CREATE TABLE IF NOT EXISTS cl_levels (
  code TEXT PRIMARY KEY,            -- 'A1' … 'C2'
  name TEXT NOT NULL,
  sort INTEGER NOT NULL
);
INSERT OR IGNORE INTO cl_levels (code, name, sort) VALUES
  ('A1','Beginner',1),('A2','Elementary',2),('B1','Intermediate',3),
  ('B2','Upper intermediate',4),('C1','Advanced',5),('C2','Proficient',6);

-- Students. Only the teacher can add them; there is no self sign-up.
CREATE TABLE IF NOT EXISTS cl_students (
  id TEXT PRIMARY KEY,              -- random id
  name TEXT NOT NULL,
  email TEXT UNIQUE,                -- lower-case Google email, if the student signs in with Google
  key_hash TEXT UNIQUE,             -- hash of the personal key, if the teacher issued one
  level TEXT REFERENCES cl_levels(code),
  goal TEXT, job TEXT, interests TEXT,
  payer TEXT NOT NULL DEFAULT 'self' CHECK (payer IN ('self','company')),
  company TEXT,                     -- who pays, when payer = 'company'
  notes TEXT,                       -- the teacher's private notes: never sent to the student
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','archived')),
  syllabus_seen INTEGER,            -- when the student pressed "Got it" on the syllabus (stage 2)
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  last_seen INTEGER,                -- last sign-in; used for the 6-month inactivity rule
  classes_before INTEGER NOT NULL DEFAULT 0  -- classes held before they were recorded here; added to "classes attended"
);
-- Added 10 Dec 2026 on existing databases with: ALTER TABLE cl_students ADD COLUMN classes_before INTEGER NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS cl_students_status ON cl_students(status);

-- The student's own profile, written by the student: a short bio, their goals and a photo.
-- The photo is in the private R2 bucket (FILES) at photo_key; only this student and the teacher can open it.
CREATE TABLE IF NOT EXISTS cl_profiles (
  student_id TEXT PRIMARY KEY REFERENCES cl_students(id),
  bio TEXT,
  goals TEXT,
  photo_key TEXT,
  updated INTEGER NOT NULL
);

-- One syllabus page per level (stage 2).
CREATE TABLE IF NOT EXISTS cl_syllabus (
  level TEXT PRIMARY KEY REFERENCES cl_levels(code),
  intro TEXT,
  topics TEXT NOT NULL DEFAULT '[]', -- JSON: [{title, summary}]
  updated INTEGER NOT NULL
);

-- The class library (stage 2). A class with student_id set is an extra class made for one student only.
CREATE TABLE IF NOT EXISTS cl_classes (
  id TEXT PRIMARY KEY,
  level TEXT REFERENCES cl_levels(code),
  student_id TEXT REFERENCES cl_students(id),
  sort INTEGER NOT NULL DEFAULT 0,  -- order within the level's course
  title TEXT NOT NULL,
  topic TEXT,
  content TEXT NOT NULL DEFAULT '{}', -- JSON: warmup, vocab, reading, video, speaking, phrases, wrapup
  short_task TEXT,                  -- JSON homework (10–15 min)
  long_task TEXT,                   -- JSON homework (30–45 min)
  speaking_task TEXT,               -- JSON: 2–3 questions to record
  archived INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_classes_level ON cl_classes(level, sort);

-- Each student's own course: the level's classes in the student's order, with skips.
CREATE TABLE IF NOT EXISTS cl_course (
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  class_id TEXT NOT NULL REFERENCES cl_classes(id),
  position INTEGER NOT NULL,
  skipped INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, class_id)
);

-- "Taught today" (stage 3).
CREATE TABLE IF NOT EXISTS cl_taught (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  class_id TEXT NOT NULL REFERENCES cl_classes(id),
  taught_on TEXT NOT NULL,          -- 'YYYY-MM-DD'
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_taught_student ON cl_taught(student_id, taught_on);

-- Homework given to one student (stage 4).
CREATE TABLE IF NOT EXISTS cl_homework (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  class_id TEXT REFERENCES cl_classes(id),
  kind TEXT NOT NULL CHECK (kind IN ('short','long','speaking')),
  due_on TEXT,                      -- 'YYYY-MM-DD'
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','submitted','marked')),
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_homework_student ON cl_homework(student_id, status);

-- What the student handed in (stages 4–5). Files and recordings live in R2; only their keys are here.
CREATE TABLE IF NOT EXISTS cl_submissions (
  id TEXT PRIMARY KEY,
  homework_id TEXT NOT NULL REFERENCES cl_homework(id),
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  answers TEXT,                     -- JSON online answers
  file_key TEXT,                    -- R2 key of an upload
  audio_key TEXT,                   -- R2 key of a voice answer
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_submissions_hw ON cl_submissions(homework_id);

-- The teacher's marking (stages 4–5).
CREATE TABLE IF NOT EXISTS cl_feedback (
  id TEXT PRIMARY KEY,
  homework_id TEXT NOT NULL REFERENCES cl_homework(id),
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  score INTEGER,                    -- 0–100, or NULL when the verdict is used instead
  verdict TEXT CHECK (verdict IN ('well_done','try_again')),
  comment TEXT,
  audio_key TEXT,                   -- R2 key of a voice-note reply
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_feedback_student ON cl_feedback(student_id);

-- Questions and replies (stage 6). from_teacher = 1 for the teacher's replies.
CREATE TABLE IF NOT EXISTS cl_messages (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  from_teacher INTEGER NOT NULL DEFAULT 0,
  reply_to TEXT,
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  read_at INTEGER
);
CREATE INDEX IF NOT EXISTS cl_messages_student ON cl_messages(student_id, created);

-- Notifications (stage 7). who = 'teacher' or a student id.
CREATE TABLE IF NOT EXISTS cl_notify_settings (
  who TEXT PRIMARY KEY,
  settings TEXT NOT NULL DEFAULT '{}', -- JSON: which notification types are on, by email and phone
  updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS cl_push_subs (
  id TEXT PRIMARY KEY,
  who TEXT NOT NULL,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_push_subs_who ON cl_push_subs(who);

-- In-class exercises a student has checked (stage 9b: classes as slides). Saved once; after that the answers are shown and it is locked.
CREATE TABLE IF NOT EXISTS cl_class_answers (
  taught_id TEXT NOT NULL REFERENCES cl_taught(id),
  ex_id TEXT NOT NULL,              -- the exercise's id inside the class's slides
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  answers TEXT NOT NULL,            -- JSON list, one per item
  created INTEGER NOT NULL,
  PRIMARY KEY (taught_id, ex_id)
);

-- The lesson calendar. Day and time are Polish time (Europe/Warsaw), as the teacher typed them.
-- A weekly booking makes one row per week with the same series_id. Cancelled lessons stay (crossed out, with the note).
CREATE TABLE IF NOT EXISTS cl_lessons (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  series_id TEXT,                   -- same id for every week of a "repeat weekly" booking
  day TEXT NOT NULL,                -- 'YYYY-MM-DD'
  time TEXT NOT NULL,               -- 'HH:MM'
  minutes INTEGER NOT NULL DEFAULT 60,
  mode TEXT NOT NULL DEFAULT 'online' CHECK (mode IN ('online','in_person')),
  place TEXT,                       -- the meeting link (online) or the address (in person)
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','cancelled')),
  note TEXT,                        -- shown to the student: why it moved or was cancelled
  moved_from TEXT,                  -- 'YYYY-MM-DD HH:MM' before it was moved
  reminded INTEGER,                 -- when the "lesson tomorrow" reminder went out
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_lessons_day ON cl_lessons(day, time);
CREATE INDEX IF NOT EXISTS cl_lessons_student ON cl_lessons(student_id, day);
CREATE INDEX IF NOT EXISTS cl_lessons_series ON cl_lessons(series_id);

-- A private calendar link per student (subscribe once in the phone's calendar app; moved lessons update by themselves).
-- Only a hash of the link's secret is kept. Making a new link stops the old one.
CREATE TABLE IF NOT EXISTS cl_cal_feeds (
  student_id TEXT PRIMARY KEY REFERENCES cl_students(id),
  token_hash TEXT NOT NULL UNIQUE,
  created INTEGER NOT NULL,
  last_used INTEGER
);

-- A student asking to move a lesson. status: open, done (the teacher moved or cancelled it), declined.
CREATE TABLE IF NOT EXISTS cl_lesson_requests (
  id TEXT PRIMARY KEY,
  lesson_id TEXT NOT NULL REFERENCES cl_lessons(id),
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  message TEXT,
  want_day TEXT,                    -- the day and time the student suggests (optional), Polish time
  want_time TEXT,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','done','declined')),
  answer TEXT,                      -- the teacher's note when declining
  created INTEGER NOT NULL,
  answered INTEGER
);
CREATE INDEX IF NOT EXISTS cl_lesson_requests_lesson ON cl_lesson_requests(lesson_id, status);
CREATE INDEX IF NOT EXISTS cl_lesson_requests_open ON cl_lesson_requests(status, created);

-- The register: one row per student per day the teacher marks (usually a lesson day from cl_lessons).
-- presence: present, late, absent (no notice), excused (told the teacher in time), or NULL = not marked yet.
-- hw_given / hw_checked are the teacher's own ticks (homework given in class or on paper; last homework checked together).
-- Homework given or marked in the Classroom that day counts on its own; it is not copied here.
CREATE TABLE IF NOT EXISTS cl_register (
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  day TEXT NOT NULL,                -- 'YYYY-MM-DD', Polish time
  lesson_id TEXT,                   -- the calendar lesson it belongs to, if any
  presence TEXT CHECK (presence IN ('present','late','absent','excused')),
  hw_given INTEGER NOT NULL DEFAULT 0,
  hw_checked INTEGER NOT NULL DEFAULT 0,
  note TEXT,                        -- the teacher's private note for the day: never sent to the student
  updated INTEGER NOT NULL,
  PRIMARY KEY (student_id, day)
);
CREATE INDEX IF NOT EXISTS cl_register_day ON cl_register(day);

-- The teacher's monthly review of one student. The student sees it only when shared = 1, and never private_note.
CREATE TABLE IF NOT EXISTS cl_reviews (
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  month TEXT NOT NULL,              -- 'YYYY-MM'
  ratings TEXT NOT NULL DEFAULT '{}', -- JSON: speaking, listening, reading, writing, vocabulary, effort: 1–5
  went_well TEXT,
  work_on TEXT,
  private_note TEXT,
  shared INTEGER,                   -- when it was shown to the student (NULL = a draft only the teacher sees)
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY (student_id, month)
);

-- Reading: short stories. student_id NULL = a story for everyone at that level; otherwise only for that student.
CREATE TABLE IF NOT EXISTS cl_stories (
  id TEXT PRIMARY KEY,
  level TEXT REFERENCES cl_levels(code),
  student_id TEXT REFERENCES cl_students(id),
  sort INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  description TEXT,                 -- one or two lines on the card
  body TEXT NOT NULL,               -- the story: paragraphs separated by a blank line
  words TEXT,                       -- JSON list: words to use when retelling
  art TEXT,                         -- which drawing the card shows (see ART in classroom-reading.js)
  archived INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_stories_level ON cl_stories(level, archived);
CREATE INDEX IF NOT EXISTS cl_stories_student ON cl_stories(student_id, archived);

-- A student's spoken retelling of a story (the recording lives in R2) and the teacher's corrections.
CREATE TABLE IF NOT EXISTS cl_retells (
  id TEXT PRIMARY KEY,
  story_id TEXT NOT NULL REFERENCES cl_stories(id),
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  audio_key TEXT,                   -- R2 key of the recording (NULL once old recordings are removed)
  audio_type TEXT,
  audio_size INTEGER,
  created INTEGER NOT NULL,
  fb_comment TEXT,                  -- the teacher's corrections
  fb_audio_key TEXT,                -- R2 key of the teacher's voice note
  fb_at INTEGER                     -- when the corrections were sent (NULL = waiting to be listened to)
);
CREATE INDEX IF NOT EXISTS cl_retells_student ON cl_retells(student_id, story_id);
CREATE INDEX IF NOT EXISTS cl_retells_waiting ON cl_retells(fb_at);

-- "Previous classes" and "Previous homework": older work the teacher uploads for one student, shown as tiles on their page.
CREATE TABLE IF NOT EXISTS cl_past (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  kind TEXT NOT NULL CHECK (kind IN ('class','homework')),
  title TEXT NOT NULL,
  day TEXT,                         -- YYYY-MM-DD, if known
  note TEXT,
  words TEXT,                       -- JSON list of words and phrases from it; they count as words learned
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
-- Added 10 Dec 2026 on existing databases with: ALTER TABLE cl_past ADD COLUMN words TEXT;
CREATE INDEX IF NOT EXISTS cl_past_student ON cl_past(student_id, kind);
-- The files on a tile; the file itself is in the private R2 bucket (FILES) at file_key.
CREATE TABLE IF NOT EXISTS cl_past_files (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL REFERENCES cl_past(id),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  size INTEGER NOT NULL,
  file_key TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_past_files_item ON cl_past_files(item_id);

-- Which ready-made Reading stories (content/stories/*.mjs) the site has already added, so each is added only once.
CREATE TABLE IF NOT EXISTS cl_seeded (id TEXT PRIMARY KEY, at INTEGER NOT NULL);

-- Practice: personal exercises for one student (grammar quizzes checked automatically; writing and speaking checked by the teacher).
CREATE TABLE IF NOT EXISTS cl_practice (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  kind TEXT NOT NULL CHECK (kind IN ('grammar','writing','speaking')),
  sort INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  intro TEXT,
  content TEXT NOT NULL DEFAULT '{}',   -- grammar: {items:[{q, options?, answer, why}]}; writing/speaking: {prompt, points, phrases, min, max, seconds}
  archived INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cl_practice_student ON cl_practice(student_id, kind);
-- Each go at an exercise: grammar answers with a score, a piece of writing, or a recording (in R2 at audio_key), and the teacher's corrections.
CREATE TABLE IF NOT EXISTS cl_practice_tries (
  id TEXT PRIMARY KEY,
  practice_id TEXT NOT NULL REFERENCES cl_practice(id),
  student_id TEXT NOT NULL REFERENCES cl_students(id),
  text TEXT,
  score INTEGER,
  total INTEGER,
  audio_key TEXT, audio_type TEXT, audio_size INTEGER,
  created INTEGER NOT NULL,
  fb_comment TEXT, fb_audio_key TEXT, fb_audio_type TEXT, fb_at INTEGER
);
CREATE INDEX IF NOT EXISTS cl_practice_tries_p ON cl_practice_tries(practice_id);
CREATE INDEX IF NOT EXISTS cl_practice_tries_s ON cl_practice_tries(student_id, fb_at);
