-- Run once in the Supabase SQL editor after the site is live.
-- Replace the two <...> values. The secret is CRON_SECRET from your environment; keep it out of git.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('lexicon-reminders', '*/15 * * * *', $$
  select net.http_post(
    url := '<APP_URL>/api/cron/notify',
    headers := '{"x-cron-secret": "<CRON_SECRET>", "Content-Type": "application/json"}'::jsonb,
    body := '{}'::jsonb
  );
$$);
