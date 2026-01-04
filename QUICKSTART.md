# 快速开始指南

## 🚀 5分钟快速部署

### 步骤 1：准备工作

确保您有：
- ✅ Node.js 18+ 已安装
- ✅ Next.js 项目已创建
- ✅ Supabase 账户已注册

### 步骤 2：复制文件到项目

```bash
cd your-nextjs-project

# 复制管理后台页面
cp -r /path/to/sri-webadmin/admin ./app/

# 复制 API 路由
cp -r /path/to/sri-webadmin/api ./app/api/admin

# 复制组件
mkdir -p ./components
cp -r /path/to/sri-webadmin/components ./components/admin

# 复制库文件
cp -r /path/to/sri-webadmin/lib/* ./lib/

# 复制 SQL 脚本
mkdir -p ./supabase
cp -r /path/to/sri-webadmin/supabase/* ./supabase/
```

### 步骤 3：安装依赖

```bash
npm install @supabase/supabase-js bcryptjs date-fns sonner lucide-react
npm install -D @types/bcryptjs
```

### 步骤 4：配置环境变量

1. 复制环境变量模板：
```bash
cp sri-webadmin/.env.template .env.local
```

2. 填写 Supabase 配置（从 Supabase Dashboard 获取）：
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
ADMIN_PASSWORD=your-secure-password
```

### 步骤 5：创建数据库表

1. 登录 Supabase Dashboard
2. 进入 SQL Editor
3. 执行验证码表创建脚本：

```bash
cat supabase/access_codes_setup.sql
# 复制内容并在 Supabase SQL Editor 中执行
```

4. 执行订单表创建脚本：

```bash
cat supabase/orders_setup.sql
# 复制内容并在 Supabase SQL Editor 中执行
```

### 步骤 6：启动项目

```bash
npm run dev
```

### 步骤 7：访问管理后台

打开浏览器访问：

```
http://localhost:3000/admin/login
```

默认密码：`admin123`（请务必修改）

---

## 📋 检查清单

部署完成后，请确认以下功能正常：

### ✅ 登录功能
- [ ] 能够正常访问登录页面
- [ ] 输入密码后能成功登录
- [ ] 登录后自动跳转到验证码管理页面

### ✅ 验证码管理
- [ ] 能够创建随机验证码
- [ ] 能够创建自定义验证码
- [ ] 能够查看验证码列表
- [ ] 能够搜索和筛选验证码
- [ ] 能够删除验证码

### ✅ 订单管理
- [ ] 能够创建订单
- [ ] 能够查看订单列表
- [ ] 能够更新订单状态
- [ ] 能够筛选订单（按状态、日期）
- [ ] 能够删除订单
- [ ] 金额显示正确（分转元）

### ✅ 统计报表
- [ ] 统计卡片数据正确
- [ ] 收入趋势图显示正常
- [ ] 订单状态分布图正常
- [ ] 最近订单列表显示

### ✅ 其他功能
- [ ] 退出登录功能正常
- [ ] 页面导航正常
- [ ] Toast 提示正常显示

---

## 🎯 下一步

部署成功后，建议：

1. **修改默认密码**
   - 编辑 `.env.local`
   - 将 `ADMIN_PASSWORD` 改为强密码

2. **测试创建验证码**
   - 创建几个测试验证码
   - 验证各种场景（随机、自定义、批量）

3. **测试订单流程**
   - 创建测试订单
   - 测试状态更新
   - 验证统计数据准确性

4. **安全检查**
   - 确认 RLS 策略生效
   - 检查 API 权限控制
   - 验证会话管理

---

## 🆘 常见问题

### Q1: 登录后立即跳转回登录页？
**A:** 检查浏览器是否允许 localStorage，或清除浏览器缓存后重试。

### Q2: API 返回 500 错误？
**A:** 检查：
1. Supabase 环境变量配置是否正确
2. 数据库表是否已创建
3. service_role_key 是否正确

### Q3: 验证码创建失败？
**A:** 确认 `bcryptjs` 已正确安装：
```bash
npm install bcryptjs @types/bcryptjs
```

### Q4: 统计数据显示为 0？
**A:** 这是正常的，因为数据库中还没有数据。创建一些订单后即可看到统计数据。

---

## 📞 获取帮助

如果遇到问题：

1. **查看浏览器控制台**
   - 按 F12 打开开发者工具
   - 查看 Console 标签页的错误信息

2. **查看服务器日志**
   - 终端中的 npm run dev 输出
   - 查找红色的错误信息

3. **检查 Supabase 日志**
   - 登录 Supabase Dashboard
   - 查看 Logs 部分

4. **参考完整文档**
   - 阅读 README.md
   - 查看具体功能说明

---

**祝您部署顺利！**
