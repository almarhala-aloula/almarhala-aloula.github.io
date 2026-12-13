-- =====================================================================
--  ALMARHALA ALOULA — Client portal & internal operations (Supabase)
--  شغّل هذا الملف مرة واحدة في: Supabase → SQL Editor → New query → Run
-- =====================================================================

-- الأدوار
create type public.app_role as enum ('super_admin','office_manager','project_manager','engineer','admin_staff','client');

-- الملف الشخصي لكل مستخدم (يُنشأ تلقائياً عند التسجيل)
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  role public.app_role not null default 'client',
  created_at timestamptz default now()
);

-- المشاريع
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,                 -- مثل FP-2026-014
  title text not null,
  type text, district text,
  client_id uuid references public.profiles(id),
  engineer_id uuid references public.profiles(id),
  progress int default 0 check (progress between 0 and 100),
  current_stage text,
  created_at timestamptz default now()
);

-- مراحل المشروع (قابلة للتخصيص)
create table public.stages (
  id bigserial primary key,
  project_id uuid references public.projects on delete cascade,
  ord int not null, name text not null,
  status text not null default 'wait' check (status in ('done','now','hold','wait')),
  visible_to_client boolean default true,
  due date, done_at timestamptz
);

-- التحديثات والرسائل
create table public.updates (
  id bigserial primary key,
  project_id uuid references public.projects on delete cascade,
  author_id uuid references public.profiles(id),
  body text not null, internal boolean default false,
  created_at timestamptz default now()
);

-- الملفات (الملف نفسه في Storage bucket خاص اسمه project-files)
create table public.files (
  id bigserial primary key,
  project_id uuid references public.projects on delete cascade,
  path text not null, label text, kind text,       -- drawing / report / invoice ...
  revision int default 1,
  approval text default 'pending' check (approval in ('pending','approved','changes')),
  client_note text,
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

-- الدفعات والفواتير
create table public.payments (
  id bigserial primary key,
  project_id uuid references public.projects on delete cascade,
  label text, amount numeric(12,2), status text default 'due' check (status in ('paid','due','late')),
  due date, paid_at date
);

-- طلبات الاجتماعات والعملاء المحتملين (من الموقع)
create table public.meetings (
  id bigserial primary key,
  project_id uuid references public.projects on delete cascade,
  requested_by uuid references public.profiles(id),
  kind text, at timestamptz, note text, status text default 'requested',
  created_at timestamptz default now()
);
create table public.leads (
  id bigserial primary key,
  name text, phone text, district text, property_type text, services text[], note text,
  source text default 'website', status text default 'new',
  created_at timestamptz default now()
);

-- سجل النشاط
create table public.activity (
  id bigserial primary key, actor uuid, project_id uuid, action text, meta jsonb,
  created_at timestamptz default now()
);

-- ===================== الصلاحيات (Row Level Security) =====================
create or replace function public.my_role() returns public.app_role
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce(public.my_role() <> 'client', false) $$;

create or replace function public.can_see(p uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select public.is_staff() or exists(select 1 from public.projects where id = p and client_id = auth.uid()) $$;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.stages   enable row level security;
alter table public.updates  enable row level security;
alter table public.files    enable row level security;
alter table public.payments enable row level security;
alter table public.meetings enable row level security;
alter table public.leads    enable row level security;
alter table public.activity enable row level security;

create policy "own profile or staff" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "staff manage profiles" on public.profiles for all using (public.my_role() in ('super_admin','office_manager'));

create policy "see own projects" on public.projects for select using (public.can_see(id));
create policy "staff write projects" on public.projects for all using (public.is_staff());

create policy "see stages" on public.stages for select using (public.can_see(project_id) and (visible_to_client or public.is_staff()));
create policy "staff stages" on public.stages for all using (public.is_staff());

create policy "see updates" on public.updates for select using (public.can_see(project_id) and (not internal or public.is_staff()));
create policy "client posts message" on public.updates for insert with check (public.can_see(project_id) and author_id = auth.uid() and internal = false);
create policy "staff updates" on public.updates for all using (public.is_staff());

create policy "see files" on public.files for select using (public.can_see(project_id));
create policy "client approves" on public.files for update using (public.can_see(project_id)) with check (public.can_see(project_id));
create policy "staff files" on public.files for all using (public.is_staff());

create policy "see payments" on public.payments for select using (public.can_see(project_id));
create policy "staff payments" on public.payments for all using (public.is_staff());

create policy "see meetings" on public.meetings for select using (public.can_see(project_id));
create policy "request meeting" on public.meetings for insert with check (public.can_see(project_id) and requested_by = auth.uid());
create policy "staff meetings" on public.meetings for all using (public.is_staff());

create policy "anyone submits lead" on public.leads for insert with check (true);
create policy "staff leads" on public.leads for all using (public.is_staff());

create policy "staff activity" on public.activity for all using (public.is_staff());

-- إنشاء الملف الشخصي تلقائياً
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin insert into public.profiles(id, full_name, phone) values (new.id, new.raw_user_meta_data->>'full_name', new.phone); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- مساحة الملفات الخاصة
insert into storage.buckets (id, name, public) values ('project-files','project-files', false) on conflict do nothing;
create policy "read project files" on storage.objects for select using (bucket_id = 'project-files' and public.can_see((storage.foldername(name))[1]::uuid));
create policy "staff upload files" on storage.objects for insert with check (bucket_id = 'project-files' and public.is_staff());
create policy "client upload to own project" on storage.objects for insert with check (bucket_id = 'project-files' and public.can_see((storage.foldername(name))[1]::uuid));
