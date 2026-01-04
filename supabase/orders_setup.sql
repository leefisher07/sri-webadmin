-- 订单表结构
-- 用于 SRI Calculator 项目的订单和支付管理

-- 1. 创建订单表
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_email text,
  user_phone text,
  amount integer not null,
  status text not null default 'pending',
  payment_method text,
  code_id uuid references public.access_codes(id),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  paid_at timestamptz
);

-- 2. 创建索引
create index if not exists idx_orders_status
  on public.orders (status);

create index if not exists idx_orders_created_at
  on public.orders (created_at desc);

create index if not exists idx_orders_user_email
  on public.orders (user_email);

-- 3. 启用 RLS
alter table public.orders enable row level security;

-- 4. 创建 RLS 策略：阻止未授权访问
drop policy if exists "orders_no_select" on public.orders;
create policy "orders_no_select"
  on public.orders
  for select
  using (false);

drop policy if exists "orders_no_insert" on public.orders;
create policy "orders_no_insert"
  on public.orders
  for insert
  with check (false);

drop policy if exists "orders_no_update" on public.orders;
create policy "orders_no_update"
  on public.orders
  for update
  using (false)
  with check (false);

drop policy if exists "orders_no_delete" on public.orders;
create policy "orders_no_delete"
  on public.orders
  for delete
  using (false);

-- 5. 添加表注释
comment on table public.orders is 'SRI Calculator 订单表';
comment on column public.orders.order_number is '订单号';
comment on column public.orders.user_email is '用户邮箱';
comment on column public.orders.user_phone is '用户手机号';
comment on column public.orders.amount is '订单金额（分）';
comment on column public.orders.status is '订单状态：pending/paid/failed/refunded';
comment on column public.orders.payment_method is '支付方式：wechat/alipay';
comment on column public.orders.code_id is '关联的验证码ID';
comment on column public.orders.paid_at is '支付完成时间';
