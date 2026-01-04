# SRI Calculator 管理后台系统

**Sexual Repression Index (SRI) v3.1.5** 专业心理测评项目的完整管理后台系统

---

## 📋 目录

- [系统概述](#系统概述)
- [功能列表](#功能列表)
- [技术栈](#技术栈)
- [文件结构](#文件结构)
- [安装部署](#安装部署)
- [数据库配置](#数据库配置)
- [功能说明](#功能说明)
- [API文档](#api文档)
- [安全说明](#安全说明)

---

## 📊 系统概述

SRI Calculator 管理后台是一个基于 Next.js 14 和 Supabase 的全栈管理系统，用于管理心理测评项目的验证码、订单和统计数据。

### 核心功能
- ✅ 验证码管理（创建、查询、删除）
- ✅ 订单管理（CRUD、状态更新、筛选）
- ✅ 统计报表（订单统计、收入趋势、验证码使用）
- ✅ 管理员认证（基于 localStorage 的会话管理）

### 技术特点
- TypeScript 类型安全
- 服务端渲染 (SSR)
- 实时数据更新
- 响应式设计
- Row Level Security (RLS) 安全策略

---

## 🎯 功能列表

### 1. 验证码管理 (/admin/codes)
- ✅ 创建验证码（随机生成/自定义）
- ✅ 批量生成验证码
- ✅ 查看验证码列表（分页）
- ✅ 搜索验证码（按备注）
- ✅ 过滤验证码（按状态：有效/无效）
- ✅ 删除验证码
- ✅ 验证码详情（显示、过期时间、使用次数）

### 2. 订单管理 (/admin/orders)
- ✅ 创建订单
- ✅ 查看订单列表（分页）
- ✅ 筛选订单（按状态、日期范围）
- ✅ 更新订单状态（待支付/已支付/失败/已退款）
- ✅ 删除订单
- ✅ 订单统计卡片（总数、各状态数量）
- ✅ 金额自动转换（分 ↔ 元）

### 3. 统计报表 (/admin/dashboard)
- ✅ 订单统计（总数、待支付、已支付、失败、退款）
- ✅ 收入统计（总收入、已支付收入）
- ✅ 验证码统计（总数、有效、无效、使用次数）
- ✅ 订单状态分布图（进度条可视化）
- ✅ 近7日收入趋势图（柱状图）
- ✅ 最近订单列表（实时更新）

### 4. 管理员认证 (/admin/login)
- ✅ 密码登录
- ✅ 会话管理（24小时有效期）
- ✅ 自动跳转（未登录重定向）
- ✅ 安全退出

---

## 🛠 技术栈

### 前端
- **Next.js 14** - React 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标库
- **date-fns** - 日期处理
- **Sonner** - Toast 通知

### 后端
- **Next.js API Routes** - 服务端API
- **Supabase** - PostgreSQL 数据库
- **bcryptjs** - 密码哈希

### 数据库
- **PostgreSQL** (via Supabase)
- **Row Level Security (RLS)** - 安全策略

---

## 📁 文件结构

```
sri-webadmin/
├── admin/                          # 管理后台页面
│   ├── login/
│   │   └── page.tsx               # 登录页面
│   ├── codes/
│   │   └── page.tsx               # 验证码管理页面
│   ├── orders/
│   │   └── page.tsx               # 订单管理页面
│   ├── dashboard/
│   │   └── page.tsx               # 统计仪表盘页面
│   └── layout.tsx                 # 管理后台布局（导航栏、侧边栏）
│
├── api/                           # API 路由
│   ├── codes/
│   │   ├── route.ts              # GET（列表）、POST（创建）
│   │   ├── [id]/
│   │   │   └── route.ts          # DELETE（删除）
│   │   └── verify/
│   │       └── route.ts          # POST（验证验证码）
│   ├── orders/
│   │   ├── route.ts              # GET（列表）、POST（创建）
│   │   └── [id]/
│   │       └── route.ts          # GET（详情）、PATCH（更新）、DELETE（删除）
│   └── stats/
│       └── route.ts              # GET（统计数据）
│
├── components/                    # UI 组件
│   ├── CodeFormDialog.tsx        # 验证码创建表单对话框
│   └── OrderFormDialog.tsx       # 订单创建表单对话框
│
├── lib/                          # 业务逻辑
│   ├── services/                 # 服务层
│   │   ├── orders.ts            # 订单服务（CRUD、统计）
│   │   └── stats.ts             # 统计服务（订单、验证码、趋势）
│   ├── types/                   # TypeScript 类型定义
│   │   ├── admin.ts             # 管理后台类型
│   │   └── codes.ts             # 验证码类型
│   ├── utils/                   # 工具函数
│   │   ├── admin-auth.ts        # 管理员认证工具
│   │   └── codes.ts             # 验证码工具（生成、哈希、验证）
│   └── supabase/                # Supabase 配置
│       └── client.ts            # Supabase 客户端
│
├── supabase/                     # 数据库 SQL 脚本
│   ├── access_codes_setup.sql   # 验证码表创建脚本
│   └── orders_setup.sql         # 订单表创建脚本
│
└── README.md                     # 本文档
```

---

## 🚀 安装部署

### 1. 前置要求

- Node.js 18+
- npm 或 yarn
- Supabase 账户

### 2. 将文件集成到项目中

将 `sri-webadmin` 文件夹中的内容复制到您的 Next.js 项目：

```bash
# 复制页面
cp -r sri-webadmin/admin/* your-project/app/admin/

# 复制 API
cp -r sri-webadmin/api/* your-project/app/api/admin/

# 复制组件
cp -r sri-webadmin/components/* your-project/components/admin/

# 复制库文件
cp -r sri-webadmin/lib/* your-project/lib/

# 复制 SQL 脚本
cp -r sri-webadmin/supabase/* your-project/supabase/
```

### 3. 安装依赖

```bash
npm install @supabase/supabase-js bcryptjs date-fns sonner lucide-react
npm install -D @types/bcryptjs
```

### 4. 配置环境变量

在项目根目录创建 `.env.local` 文件：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# 管理员密码（建议修改）
ADMIN_PASSWORD=admin123
```

### 5. 配置数据库

登录 Supabase Dashboard，执行以下 SQL 脚本：

#### 5.1 创建验证码表

```bash
# 在 Supabase SQL Editor 中执行
cat supabase/access_codes_setup.sql
```

#### 5.2 创建订单表

```bash
# 在 Supabase SQL Editor 中执行
cat supabase/orders_setup.sql
```

### 6. 启动项目

```bash
npm run dev
```

访问：http://localhost:3000/admin/login

---

## 🗄️ 数据库配置

### 表结构

#### access_codes 表（验证码）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| code_hash | text | 验证码哈希值（bcrypt） |
| plain_code | text | 明文验证码（仅创建时返回） |
| expires_at | timestamptz | 过期时间 |
| max_uses | integer | 最大使用次数 |
| used_count | integer | 已使用次数 |
| description | text | 备注 |
| created_at | timestamptz | 创建时间 |

#### orders 表（订单）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| order_number | text | 订单号（唯一） |
| user_email | text | 用户邮箱 |
| user_phone | text | 用户手机 |
| amount | integer | 订单金额（分） |
| status | text | 状态：pending/paid/failed/refunded |
| payment_method | text | 支付方式 |
| code_id | uuid | 关联的验证码ID |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |
| paid_at | timestamptz | 支付时间 |

### 安全策略 (RLS)

两个表都启用了 Row Level Security (RLS)，阻止未授权的直接访问：

```sql
-- 所有直接查询都被拒绝
-- 必须使用 service_role_key 通过后端 API 访问
```

---

## 📖 功能说明

### 验证码管理

#### 创建验证码

1. 点击"创建验证码"按钮
2. 选择生成模式：
   - **随机生成**：自动生成12位随机验证码，可批量创建
   - **自定义**：手动输入验证码（至少6位）
3. 设置：
   - 过期时间（必填）
   - 最大使用次数（默认100）
   - 备注（可选）
4. 创建成功后会显示明文验证码，**请务必保存**

#### 验证码状态

- **有效**：未过期且未达到最大使用次数
- **无效**：已过期或已达到最大使用次数

### 订单管理

#### 创建订单

1. 点击"创建订单"按钮
2. 填写信息：
   - 用户邮箱或手机号（至少一个）
   - 订单金额（元）
   - 支付方式（支付宝/微信/银行卡/其他）
3. 订单号自动生成（格式：SRI{timestamp}{random}）
4. 默认状态为"待支付"

#### 更新订单状态

直接在列表中点击状态下拉框即可更新：
- **待支付** → **已支付**：标记支付完成，记录 paid_at
- **待支付** → **支付失败**：支付失败
- **已支付** → **已退款**：退款处理

#### 筛选订单

- **按状态筛选**：全部/待支付/已支付/失败/已退款
- **按日期筛选**：选择开始和结束日期

### 统计报表

#### 数据卡片

- **订单总数**：所有订单数量
- **总收入**：已支付订单的总金额
- **验证码总数**：所有验证码数量
- **验证码使用**：总使用次数和平均使用次数

#### 可视化图表

- **订单状态分布**：进度条显示各状态订单占比
- **收入趋势**：近7日每日收入柱状图
- **最近订单**：最新10条订单记录

---

## 🔌 API 文档

### 验证码 API

#### GET /api/admin/codes
获取验证码列表

**Query 参数：**
- `page`: 页码（默认1）
- `pageSize`: 每页条数（默认20，最大50）
- `search`: 搜索备注
- `status`: 状态筛选（all/active/inactive）

**响应：**
```json
{
  "items": [
    {
      "id": "uuid",
      "displayCode": "XXXX-XXXX-XXXX",
      "status": "active",
      "expiresAt": "2025-12-31T23:59:59Z",
      "usage": "5/100",
      "description": "测试验证码"
    }
  ],
  "total": 100
}
```

#### POST /api/admin/codes
创建验证码

**请求体：**
```json
{
  "mode": "random",          // 或 "custom"
  "quantity": 10,            // 随机模式
  "plainCode": "MYCODE123",  // 自定义模式
  "expiresAt": "2025-12-31T23:59:59Z",
  "maxUses": 100,
  "description": "备注"
}
```

**响应：**
```json
{
  "ids": ["uuid1", "uuid2"],
  "plainCodes": ["CODE1", "CODE2"],
  "batchCreatedAt": "2025-12-18T10:00:00Z"
}
```

#### DELETE /api/admin/codes/:id
删除验证码

**响应：**
```json
{
  "message": "删除成功"
}
```

### 订单 API

#### GET /api/admin/orders
获取订单列表

**Query 参数：**
- `page`: 页码
- `pageSize`: 每页条数
- `status`: 状态（all/pending/paid/failed/refunded）
- `dateFrom`: 开始日期（YYYY-MM-DD）
- `dateTo`: 结束日期（YYYY-MM-DD）

**响应：**
```json
{
  "items": [
    {
      "id": "uuid",
      "order_number": "SRI17661138510001",
      "user_email": "user@example.com",
      "user_phone": "13800138000",
      "amount": 9900,
      "status": "paid",
      "payment_method": "alipay",
      "created_at": "2025-12-18T10:00:00Z",
      "paid_at": "2025-12-18T10:05:00Z"
    }
  ],
  "total": 100
}
```

#### POST /api/admin/orders
创建订单

**请求体：**
```json
{
  "userEmail": "user@example.com",
  "userPhone": "13800138000",
  "amount": 9900,              // 单位：分
  "paymentMethod": "alipay"
}
```

#### PATCH /api/admin/orders/:id
更新订单状态

**请求体：**
```json
{
  "status": "paid",
  "codeId": "uuid"  // 可选，关联验证码
}
```

#### DELETE /api/admin/orders/:id
删除订单

### 统计 API

#### GET /api/admin/stats
获取统计数据

**响应：**
```json
{
  "orders": {
    "total": 100,
    "pending": 10,
    "paid": 85,
    "failed": 3,
    "refunded": 2,
    "totalRevenue": 990000,
    "paidRevenue": 841500
  },
  "codes": {
    "total": 50,
    "active": 30,
    "inactive": 20,
    "totalUsage": 150,
    "averageUsage": 3.0
  },
  "recentOrders": [...],
  "revenueTrend": [
    {
      "date": "2025-12-18",
      "count": 10,
      "revenue": 99000
    }
  ]
}
```

---

## 🔒 安全说明

### 1. 管理员认证

- 密码存储在环境变量中
- 使用 bcrypt 进行密码验证
- 会话 token 存储在 localStorage
- 24小时自动过期

### 2. 数据库安全

- 启用 Row Level Security (RLS)
- 阻止所有直接客户端访问
- 必须通过 service_role_key 访问

### 3. 验证码安全

- 使用 bcrypt 哈希存储
- 明文验证码仅在创建时返回一次
- 数据库中不存储完整明文

### 4. 建议

- ✅ 定期更改 ADMIN_PASSWORD
- ✅ 使用 HTTPS（生产环境）
- ✅ 限制 service_role_key 的访问权限
- ✅ 定期备份数据库
- ✅ 监控异常登录行为

---

## 📝 开发日志

### v1.0.0 (2025-12-18)

**完成功能：**
- ✅ 验证码管理系统
- ✅ 订单管理系统
- ✅ 统计报表系统
- ✅ 管理员认证系统
- ✅ Supabase 集成
- ✅ 完整的 TypeScript 类型定义
- ✅ 响应式 UI 设计

**测试状态：**
- ✅ 所有 API 接口正常
- ✅ 数据库表创建成功
- ✅ 前端页面渲染正常
- ✅ 数据统计准确

---

## 🆘 故障排除

### 问题1：登录页面显示 "missing required error components"

**解决方案：**
1. 硬刷新浏览器（Cmd+Shift+R / Ctrl+Shift+R）
2. 清除浏览器缓存
3. 使用无痕模式访问
4. 检查开发服务器是否正常运行

### 问题2：API 返回 "Could not find the table"

**解决方案：**
1. 确认已在 Supabase 中执行 SQL 脚本
2. 检查 .env.local 配置是否正确
3. 验证 SUPABASE_SERVICE_ROLE_KEY 是否有效

### 问题3：验证码创建失败

**解决方案：**
1. 检查是否已安装 bcryptjs
2. 确认数据库表存在
3. 查看浏览器控制台错误信息

---

## 📧 技术支持

如有问题，请检查：
1. 浏览器控制台（F12 → Console）
2. 开发服务器日志
3. Supabase Dashboard 日志

---

## 📜 许可证

本项目仅供学习和研究使用，请勿用于商业用途。

---

**最后更新：2025-12-18**
