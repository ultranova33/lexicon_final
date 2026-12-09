-- Run once in the Supabase SQL editor after the site is live.
-- Replace <CRON_SECRET> with the CRON_SECRET from your Vercel settings; keep it out of git.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('lexicon-reminders', '*/15 * * * *', $$
  select net.http_post(
    url := 'https://lexicon-final.vercel.app/api/cron/notify',
    headers := jsonb_build_object('x-cron-secret', '<CRON_SECRET>', 'Content-Type', 'application/json'),
    body := '{}'::jsonb
  );
$$);
