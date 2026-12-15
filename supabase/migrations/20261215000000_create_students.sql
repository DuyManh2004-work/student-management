create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  student_code text not null unique,
  full_name text not null,
  email text not null unique,
  phone text not null,
  date_of_birth date not null,
  gender text not null check (gender in ('male', 'female', 'other')),
  address text not null,
  avatar_url text,
  avatar_public_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists students_full_name_idx
  on public.students (full_name);

create index if not exists students_student_code_idx
  on public.students (student_code);

create or replace function public.set_students_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_students_updated_at on public.students;

create trigger set_students_updated_at
before update on public.students
for each row
execute function public.set_students_updated_at();

alter table public.students enable row level security;

create policy "Public can read students"
on public.students
for select
to anon, authenticated
using (true);

create policy "Public can insert students"
on public.students
for insert
to anon, authenticated
with check (true);

create policy "Public can update students"
on public.students
for update
to anon, authenticated
using (true)
with check (true);

create policy "Public can delete students"
on public.students
for delete
to anon, authenticated
using (true);

grant select, insert, update, delete
on table public.students
to anon, authenticated;
