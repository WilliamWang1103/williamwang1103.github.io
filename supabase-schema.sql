-- ============================================================
--  Supabase 数据库初始化脚本
--  用法：Supabase 控制台 → 左侧 SQL Editor → New query
--        粘贴本文件全部内容 → 点击 Run
-- ============================================================

-- 1) 管理员邮箱表
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz default now()
);

-- 2) 判断当前登录用户是否为管理员（security definer 可绕过 RLS 读取 admins 表）
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admins
    where email = lower(auth.jwt() ->> 'email')
  );
$$;

-- 3) 留言表
create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text,
  message text not null,
  created_at timestamptz default now()
);

-- 4) 网页可编辑内容表（key -> 值）
create table if not exists public.site_content (
  field text primary key,
  value text not null,
  updated_at timestamptz default now()
);

-- ============================================================
--  行级安全策略（RLS）
-- ============================================================
alter table public.admins enable row level security;
alter table public.guestbook enable row level security;
alter table public.site_content enable row level security;

-- admins 表：任何普通用户 / 匿名用户都不可读（仅 owner / service_role 可管理）
drop policy if exists "admins no access" on public.admins;
create policy "admins no access" on public.admins for all using (false);

-- guestbook：所有人可读；登录用户可发；管理员可删
drop policy if exists "guestbook read all" on public.guestbook;
create policy "guestbook read all" on public.guestbook for select using (true);

drop policy if exists "guestbook auth insert" on public.guestbook;
create policy "guestbook auth insert" on public.guestbook for insert
  with check (auth.uid() = user_id);

drop policy if exists "guestbook admin delete" on public.guestbook;
create policy "guestbook admin delete" on public.guestbook for delete
  using (public.is_admin());

-- site_content：所有人可读；仅管理员可写 / 改 / 删
drop policy if exists "site_content read all" on public.site_content;
create policy "site_content read all" on public.site_content for select using (true);

drop policy if exists "site_content admin write" on public.site_content;
create policy "site_content admin write" on public.site_content for insert
  with check (public.is_admin());

drop policy if exists "site_content admin update" on public.site_content;
create policy "site_content admin update" on public.site_content for update
  using (public.is_admin());

drop policy if exists "site_content admin delete" on public.site_content;
create policy "site_content admin delete" on public.site_content for delete
  using (public.is_admin());

-- ============================================================
--  写入超级管理员邮箱（★★★ 把 YOUR_ADMIN_EMAIL 改成你自己的邮箱 ★★★）
--  注意：必须和 supabase-config.js 里的 adminEmail 保持一致（小写）
-- ============================================================
insert into public.admins(email) values ('YOUR_ADMIN_EMAIL')
on conflict (email) do nothing;

-- ============================================================
--  可选（推荐）：关闭「邮箱确认」，方便学生注册后直接登录
--  方法：Authentication → Providers → Email → 关闭「Confirm email」
-- ============================================================
