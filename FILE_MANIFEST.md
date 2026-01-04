# SRI Calculator 管理后台 - 文件清单

## 📂 完整文件列表

### 📄 文档文件 (4)
```
README.md                      # 主文档（功能说明、部署指南）
QUICKSTART.md                  # 快速开始指南
API_DOCUMENTATION.md           # API 接口文档
.env.template                  # 环境变量模板
```

### 🖥️ 管理后台页面 (5)
```
admin/
├── layout.tsx                 # 管理后台布局（导航栏、侧边栏、认证检查）
├── login/
│   └── page.tsx              # 登录页面
├── codes/
│   └── page.tsx              # 验证码管理页面
├── orders/
│   └── page.tsx              # 订单管理页面
└── dashboard/
    └── page.tsx              # 统计仪表盘页面
```

### 🔌 API 路由 (5)
```
api/
├── codes/
│   ├── route.ts              # 验证码列表、创建
│   └── [id]/
│       └── route.ts          # 验证码删除
├── orders/
│   ├── route.ts              # 订单列表、创建
│   └── [id]/
│       └── route.ts          # 订单详情、更新、删除
└── stats/
    └── route.ts              # 统计数据
```

### 🧩 UI 组件 (2)
```
components/
├── CodeFormDialog.tsx        # 验证码创建表单对话框
└── OrderFormDialog.tsx       # 订单创建表单对话框
```

### 📚 业务逻辑库 (8)
```
lib/
├── services/                 # 服务层
│   ├── orders.ts            # 订单服务（CRUD、业务逻辑）
│   └── stats.ts             # 统计服务（数据聚合）
├── types/                   # TypeScript 类型定义
│   ├── admin.ts             # 管理后台类型
│   └── codes.ts             # 验证码类型
├── utils/                   # 工具函数
│   ├── admin-auth.ts        # 管理员认证工具
│   └── codes.ts             # 验证码工具（生成、哈希、验证）
└── supabase/                # Supabase 配置
    └── client.ts            # Supabase 客户端初始化
```

### 🗄️ 数据库 SQL 脚本 (2)
```
supabase/
├── access_codes_setup.sql    # 验证码表创建脚本
└── orders_setup.sql          # 订单表创建脚本
```

---

## 📊 统计信息

| 项目 | 数量 |
|------|------|
| 总文件数 | 26 |
| TypeScript/TSX 文件 | 19 |
| SQL 脚本 | 2 |
| Markdown 文档 | 4 |
| 配置文件 | 1 |

---

## 🎯 核心功能模块

### 1. 验证码管理 (3 文件)
- `admin/codes/page.tsx` - 前端页面
- `api/codes/route.ts` - API 接口
- `components/CodeFormDialog.tsx` - 表单组件

### 2. 订单管理 (3 文件)
- `admin/orders/page.tsx` - 前端页面
- `api/orders/route.ts` - API 接口
- `components/OrderFormDialog.tsx` - 表单组件

### 3. 统计报表 (2 文件)
- `admin/dashboard/page.tsx` - 前端页面
- `api/stats/route.ts` - API 接口

### 4. 管理员认证 (2 文件)
- `admin/login/page.tsx` - 登录页面
- `lib/utils/admin-auth.ts` - 认证工具

### 5. 数据服务层 (2 文件)
- `lib/services/orders.ts` - 订单服务
- `lib/services/stats.ts` - 统计服务

---

## 💾 代码行数统计

| 文件类型 | 文件数 | 估算代码行数 |
|----------|--------|--------------|
| 页面组件 (.tsx) | 5 | ~1,000 |
| API 路由 (.ts) | 5 | ~400 |
| UI 组件 (.tsx) | 2 | ~400 |
| 服务层 (.ts) | 2 | ~300 |
| 工具函数 (.ts) | 3 | ~200 |
| 类型定义 (.ts) | 2 | ~150 |
| SQL 脚本 (.sql) | 2 | ~150 |
| **总计** | **21** | **~2,600** |

---

## 🔗 文件依赖关系

```
管理后台页面
    ↓ 使用
UI 组件
    ↓ 调用
API 路由
    ↓ 调用
服务层
    ↓ 使用
Supabase 客户端
    ↓ 连接
数据库表
```

---

## 📦 外部依赖包

### 必需依赖
```json
{
  "@supabase/supabase-js": "^2.x",
  "bcryptjs": "^2.x",
  "date-fns": "^3.x",
  "sonner": "^1.x",
  "lucide-react": "^0.x"
}
```

### 开发依赖
```json
{
  "@types/bcryptjs": "^2.x"
}
```

---

## 🛠️ 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: PostgreSQL (Supabase)
- **认证**: bcryptjs
- **UI组件**: 自定义组件 + Lucide Icons
- **通知**: Sonner Toast

---

## 📌 重要文件说明

### 核心配置文件
- `.env.template` - 环境变量模板（需复制为 .env.local）

### 数据库脚本
- `access_codes_setup.sql` - 验证码表结构、索引、RLS 策略
- `orders_setup.sql` - 订单表结构、索引、RLS 策略

### 类型定义
- `lib/types/admin.ts` - Order、OrderFilters、CreateOrderInput 等
- `lib/types/codes.ts` - AccessCode、UiCode、CreateCodeInput 等

### 业务逻辑
- `lib/services/orders.ts` - 订单 CRUD、统计
- `lib/services/stats.ts` - 数据聚合、趋势分析

---

## 🔄 更新日志

**v1.0.0 - 2025-12-18**
- ✅ 初始版本发布
- ✅ 验证码管理功能完成
- ✅ 订单管理功能完成
- ✅ 统计报表功能完成
- ✅ 完整文档编写

---

## 📝 使用建议

1. **开始使用**
   - 阅读 `QUICKSTART.md` 进行快速部署
   - 参考 `README.md` 了解详细功能

2. **API 集成**
   - 查看 `API_DOCUMENTATION.md` 了解接口详情
   - 所有接口都有完整的请求/响应示例

3. **自定义开发**
   - 修改 `admin/` 文件夹下的页面
   - 扩展 `lib/services/` 中的业务逻辑
   - 在 `api/` 中添加新的接口

---

**最后更新：2025-12-18**
