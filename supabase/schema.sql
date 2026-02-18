-- ============================================
-- סכמת DB - מדריך מסעדות כשרות בישראל
-- הרץ קובץ זה ב: Supabase → SQL Editor → New Query
-- ============================================

create extension if not exists "uuid-ossp";

-- -----------------------------------------------
-- אזורים
-- -----------------------------------------------
create table regions (
  id serial primary key,
  name text not null,
  name_en text
);

insert into regions (name, name_en) values
  ('תל אביב והמרכז', 'tel-aviv'),
  ('ירושלים', 'jerusalem'),
  ('חיפה והצפון', 'haifa'),
  ('באר שבע והדרום', 'beer-sheva'),
  ('השרון', 'sharon'),
  ('גוש דן', 'gush-dan'),
  ('יהודה ושומרון', 'west-bank');

-- -----------------------------------------------
-- גופי כשרות
-- -----------------------------------------------
create table certifiers (
  id serial primary key,
  name text not null,
  short_name text,
  type text not null check (type in ('rabbanut', 'badatz', 'mehadrin', 'other')),
  level text check (level in ('basic', 'mehadrin', 'mehadrin_min_hamehadrin')),
  website text
);

insert into certifiers (name, short_name, type, level, website) values
  ('רבנות ראשית לישראל', 'רבנות ראשית', 'rabbanut', 'basic', 'https://www.kashrut.com'),
  ('רבנות תל אביב', 'רבנות ת"א', 'rabbanut', 'basic', null),
  ('רבנות ירושלים', 'רבנות י-ם', 'rabbanut', 'basic', null),
  ('רבנות חיפה', 'רבנות חיפה', 'rabbanut', 'basic', null),
  ('בד"צ העדה החרדית', 'עדה חרדית', 'badatz', 'mehadrin_min_hamehadrin', 'https://www.edah.org'),
  ('בד"צ בית יוסף', 'בית יוסף', 'badatz', 'mehadrin', 'https://www.baddatz.com'),
  ('בד"צ מחפוד (יורה דעה)', 'מחפוד', 'badatz', 'mehadrin', null),
  ('בד"צ לנדא', 'לנדא', 'badatz', 'mehadrin', null),
  ('בד"צ אגודת ישראל', 'אגו"י', 'badatz', 'mehadrin', null),
  ('כשר למהדרין', 'מהדרין', 'mehadrin', 'mehadrin', null);

-- -----------------------------------------------
-- מסעדות
-- -----------------------------------------------
create table restaurants (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  address text not null,
  city text not null,
  region_id int references regions(id),
  phone text,
  website text,
  google_place_id text,

  -- סוג
  cuisine_type text not null check (cuisine_type in ('meat', 'dairy', 'parve')),
  restaurant_type text not null default 'restaurant',
  -- אפשרויות: restaurant / cafe / pizza / sushi / burger / hummus / bar / bakery / catering / other

  -- פרטי כשרות
  is_glatt boolean default false,
  chalav_israel boolean default false,
  bishul_israel boolean default false,
  pas_israel boolean default false,
  yashan boolean default false,

  -- מידע כללי
  description text,
  image_url text,
  price_range int check (price_range between 1 and 4), -- 1=זול, 4=יקר

  -- ניהול
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_by uuid references auth.users(id),
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- -----------------------------------------------
-- הכשרים למסעדה (יכולה להיות יותר מאחת)
-- -----------------------------------------------
create table restaurant_certifications (
  id serial primary key,
  restaurant_id uuid references restaurants(id) on delete cascade,
  certifier_id int references certifiers(id),
  certificate_number text,
  valid_from date,
  valid_until date,
  notes text
);

-- -----------------------------------------------
-- ביקורות
-- -----------------------------------------------
create table reviews (
  id uuid primary key default uuid_generate_v4(),
  restaurant_id uuid references restaurants(id) on delete cascade,
  user_id uuid references auth.users(id),
  rating int not null check (rating between 1 and 5),
  title text,
  body text,
  created_at timestamptz default now()
);

-- -----------------------------------------------
-- אינדקסים לביצועים
-- -----------------------------------------------
create index on restaurants(region_id);
create index on restaurants(cuisine_type);
create index on restaurants(status);
create index on restaurants(city);
create index on restaurants(restaurant_type);
create index on restaurant_certifications(restaurant_id);
create index on restaurant_certifications(certifier_id);
create index on reviews(restaurant_id);

-- -----------------------------------------------
-- פונקציה לעדכון updated_at אוטומטי
-- -----------------------------------------------
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger restaurants_updated_at
  before update on restaurants
  for each row execute function update_updated_at();

-- -----------------------------------------------
-- Row Level Security
-- -----------------------------------------------
alter table restaurants enable row level security;
alter table reviews enable row level security;
alter table restaurant_certifications enable row level security;
alter table certifiers enable row level security;
alter table regions enable row level security;

-- כולם יכולים לקרוא
create policy "Public read approved restaurants"
  on restaurants for select using (status = 'approved');

create policy "Public read certifiers"
  on certifiers for select using (true);

create policy "Public read regions"
  on regions for select using (true);

create policy "Public read certifications"
  on restaurant_certifications for select using (true);

create policy "Public read reviews"
  on reviews for select using (true);

-- משתמשים מחוברים יכולים להגיש מסעדות
create policy "Users can submit restaurants"
  on restaurants for insert
  with check (auth.uid() = submitted_by);

-- משתמשים מחוברים יכולים לכתוב ביקורות
create policy "Authenticated users can write reviews"
  on reviews for insert
  with check (auth.uid() = user_id);
