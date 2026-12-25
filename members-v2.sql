-- Run once in Supabase > SQL Editor, after members.sql. Safe to run again. It only adds columns and never removes anything.
-- It lets the members' page show lesson levels, dates for live sessions and recordings, and "Coming soon" lessons.
alter table public.member_content add column if not exists level text not null default 'beginner';   -- beginner, intermediate, advanced
alter table public.member_content add column if not exists starts_at timestamptz;                      -- date and time of a live session or recording
alter table public.member_content alter column url drop not null;                                       -- leave the link empty to show "Coming soon"

-- kind can be: lesson, video, live, recording, assignment, notes, link
-- Video links from YouTube, Vimeo, Loom, Google Drive and Bunny play inside the page. Other links open in a new tab.
