-- Safe to run again. Row level security is on with no policies, so Supabase's public API exposes nothing.
create table if not exists users (
  id            bigint generated always as identity primary key,
  username      text not null unique,
  password_hash text not null,
  recovery_hash text not null,
  track         text not null default 'networking',
  timezone      text not null default 'Asia/Kolkata',
  reminders     jsonb not null,
  last_seen_at  timestamptz not null default now(),
  created_at    timestamptz not null default now()
);
alter table users add column if not exists mode text not null default 'tech';
create table if not exists sessions (
  token_hash text primary key,
  user_id    bigint not null references users(id) on delete cascade,
  expires_at timestamptz not null
);
create table if not exists login_attempts (
  username     text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists login_attempts_by_user on login_attempts (username, attempted_at);
create table if not exists reads (
  user_id      bigint not null references users(id) on delete cascade,
  event_id     text not null,
  slug         text not null,
  completed_at timestamptz not null,
  local_day    text not null,
  seconds      integer not null,
  quiz_score   integer not null,
  primary key (user_id, event_id)
);
create table if not exists weak (
  user_id        bigint not null references users(id) on delete cascade,
  slug           text not null,
  question_index integer not null,
  wrong_at       timestamptz not null,
  primary key (user_id, slug, question_index)
);
create table if not exists push_subscriptions (
  endpoint   text primary key,
  user_id    bigint not null references users(id) on delete cascade,
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);
create table if not exists notification_log (
  user_id   bigint not null references users(id) on delete cascade,
  slot      text not null,
  local_day text not null,
  sent_at   timestamptz not null default now(),
  primary key (user_id, slot, local_day)
);
create table if not exists error_reports (
  id         bigint generated always as identity primary key,
  user_id    bigint references users(id) on delete set null,
  slug       text not null,
  note       text not null,
  created_at timestamptz not null default now()
);

alter table users              enable row level security;
alter table sessions           enable row level security;
alter table login_attempts     enable row level security;
alter table reads              enable row level security;
alter table weak               enable row level security;
alter table push_subscriptions enable row level security;
alter table notification_log   enable row level security;
alter table error_reports      enable row level security;
