# API 接口说明文档

## 目录
- [验证码 API](#验证码-api)
- [订单 API](#订单-api)
- [统计 API](#统计-api)
- [认证说明](#认证说明)
- [错误处理](#错误处理)

---

## 验证码 API

### 1. 获取验证码列表

**接口：** `GET /api/admin/codes`

**Query 参数：**

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 20 | 每页条数（最大50） |
| search | string | 否 | - | 搜索备注 |
| status | string | 否 | all | 状态筛选：all/active/inactive |

**示例请求：**
```bash
GET /api/admin/codes?page=1&pageSize=20&status=active
```

**成功响应：**
```json
{
  "items": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "displayCode": "ABCD-EFGH-IJKL",
      "status": "active",
      "expiresAt": "2025-12-31T23:59:59.000Z",
      "usage": "5/100",
      "description": "测试验证码"
    }
  ],
  "total": 100
}
```

---

### 2. 创建验证码

**接口：** `POST /api/admin/codes`

**请求体：**

#### 随机生成模式
```json
{
  "mode": "random",
  "quantity": 10,
  "expiresAt": "2025-12-31T23:59:59.000Z",
  "maxUses": 100,
  "description": "批量测试验证码"
}
```

#### 自定义模式
```json
{
  "mode": "custom",
  "plainCode": "MYCODE123",
  "expiresAt": "2025-12-31T23:59:59.000Z",
  "maxUses": 100,
  "description": "自定义验证码"
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| mode | string | 是 | random 或 custom |
| quantity | number | 随机模式必填 | 生成数量（1-100） |
| plainCode | string | 自定义模式必填 | 自定义验证码（至少6位） |
| expiresAt | string | 是 | 过期时间（ISO 8601） |
| maxUses | number | 是 | 最大使用次数 |
| description | string | 否 | 备注 |

**成功响应：**
```json
{
  "ids": [
    "123e4567-e89b-12d3-a456-426614174000",
    "123e4567-e89b-12d3-a456-426614174001"
  ],
  "plainCodes": [
    "ABCD-EFGH-IJKL",
    "MNOP-QRST-UVWX"
  ],
  "batchCreatedAt": "2025-12-18T10:00:00.000Z"
}
```

**错误响应：**
```json
{
  "message": "验证码已存在"
}
```

---

### 3. 删除验证码

**接口：** `DELETE /api/admin/codes/:id`

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 验证码ID（UUID） |

**示例请求：**
```bash
DELETE /api/admin/codes/123e4567-e89b-12d3-a456-426614174000
```

**成功响应：**
```json
{
  "message": "删除成功"
}
```

---

### 4. 验证验证码

**接口：** `POST /api/admin/codes/verify`

**请求体：**
```json
{
  "code": "ABCD-EFGH-IJKL"
}
```

**成功响应：**
```json
{
  "success": true,
  "verifiedUntil": 1735689599000,
  "codeId": "123e4567-e89b-12d3-a456-426614174000",
  "remainingUses": 95
}
```

**失败响应：**
```json
{
  "success": false,
  "error": "验证码不存在"
}
```

---

## 订单 API

### 1. 获取订单列表

**接口：** `GET /api/admin/orders`

**Query 参数：**

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 20 | 每页条数（最大50） |
| status | string | 否 | all | pending/paid/failed/refunded/all |
| dateFrom | string | 否 | - | 开始日期（YYYY-MM-DD） |
| dateTo | string | 否 | - | 结束日期（YYYY-MM-DD） |

**示例请求：**
```bash
GET /api/admin/orders?page=1&status=paid&dateFrom=2025-12-01&dateTo=2025-12-31
```

**成功响应：**
```json
{
  "items": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "order_number": "SRI17661138510001",
      "user_email": "user@example.com",
      "user_phone": "13800138000",
      "amount": 9900,
      "status": "paid",
      "payment_method": "alipay",
      "code_id": "123e4567-e89b-12d3-a456-426614174001",
      "created_at": "2025-12-18T10:00:00.000Z",
      "updated_at": "2025-12-18T10:05:00.000Z",
      "paid_at": "2025-12-18T10:05:00.000Z"
    }
  ],
  "total": 100
}
```

---

### 2. 创建订单

**接口：** `POST /api/admin/orders`

**请求体：**
```json
{
  "userEmail": "user@example.com",
  "userPhone": "13800138000",
  "amount": 9900,
  "paymentMethod": "alipay"
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| userEmail | string | 否 | 用户邮箱（与 userPhone 至少一个） |
| userPhone | string | 否 | 用户手机号（与 userEmail 至少一个） |
| amount | number | 是 | 订单金额（单位：分） |
| paymentMethod | string | 是 | alipay/wechat/bank_card/other |

**成功响应：**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "order_number": "SRI17661138510001",
  "user_email": "user@example.com",
  "user_phone": "13800138000",
  "amount": 9900,
  "status": "pending",
  "payment_method": "alipay",
  "created_at": "2025-12-18T10:00:00.000Z",
  "updated_at": "2025-12-18T10:00:00.000Z"
}
```

---

### 3. 获取订单详情

**接口：** `GET /api/admin/orders/:id`

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 订单ID（UUID） |

**示例请求：**
```bash
GET /api/admin/orders/123e4567-e89b-12d3-a456-426614174000
```

**成功响应：**（同订单对象）

**失败响应：**
```json
{
  "message": "订单不存在"
}
```

---

### 4. 更新订单状态

**接口：** `PATCH /api/admin/orders/:id`

**请求体：**
```json
{
  "status": "paid",
  "codeId": "123e4567-e89b-12d3-a456-426614174001"
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | string | 是 | pending/paid/failed/refunded |
| codeId | string | 否 | 关联的验证码ID |

**成功响应：**（返回更新后的订单对象）

**注意事项：**
- 状态更新为 `paid` 时，会自动设置 `paid_at` 字段
- 可以通过 `codeId` 关联验证码

---

### 5. 删除订单

**接口：** `DELETE /api/admin/orders/:id`

**示例请求：**
```bash
DELETE /api/admin/orders/123e4567-e89b-12d3-a456-426614174000
```

**成功响应：**
```json
{
  "message": "订单已删除"
}
```

---

## 统计 API

### 获取统计数据

**接口：** `GET /api/admin/stats`

**无需参数**

**成功响应：**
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
  "recentOrders": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "order_number": "SRI17661138510001",
      "amount": 9900,
      "status": "paid",
      "created_at": "2025-12-18T10:00:00.000Z"
    }
  ],
  "revenueTrend": [
    {
      "date": "2025-12-12",
      "count": 8,
      "revenue": 79200
    },
    {
      "date": "2025-12-13",
      "count": 12,
      "revenue": 118800
    }
  ]
}
```

**字段说明：**

#### orders 对象
| 字段 | 类型 | 说明 |
|------|------|------|
| total | number | 订单总数 |
| pending | number | 待支付订单数 |
| paid | number | 已支付订单数 |
| failed | number | 失败订单数 |
| refunded | number | 已退款订单数 |
| totalRevenue | number | 总收入（分） |
| paidRevenue | number | 已支付收入（分） |

#### codes 对象
| 字段 | 类型 | 说明 |
|------|------|------|
| total | number | 验证码总数 |
| active | number | 有效验证码数 |
| inactive | number | 无效验证码数 |
| totalUsage | number | 总使用次数 |
| averageUsage | number | 平均使用次数 |

#### revenueTrend 数组
每个元素包含：
| 字段 | 类型 | 说明 |
|------|------|------|
| date | string | 日期（YYYY-MM-DD） |
| count | number | 当日订单数 |
| revenue | number | 当日收入（分） |

---

## 认证说明

### 当前实现

所有 API 接口在代码中都有预留认证检查位置（标记为 `TODO`）：

```typescript
// TODO: 添加管理员认证检查
```

### 建议实现方式

1. **基于 Token 的认证**

```typescript
// 在 API 中添加认证中间件
export async function GET(request: NextRequest) {
  // 验证 Authorization header
  const token = request.headers.get('authorization')?.replace('Bearer ', '');

  if (!isValidAdminSession(token, expiresAt)) {
    return NextResponse.json(
      { message: '未授权' },
      { status: 401 }
    );
  }

  // 继续处理请求...
}
```

2. **前端发送 Token**

```typescript
const response = await fetch('/api/admin/orders', {
  headers: {
    'Authorization': `Bearer ${sessionToken}`
  }
});
```

---

## 错误处理

### 标准错误响应格式

```json
{
  "message": "错误描述",
  "details": "详细错误信息（可选）"
}
```

### HTTP 状态码

| 状态码 | 说明 | 示例 |
|--------|------|------|
| 200 | 成功 | GET 请求成功 |
| 201 | 创建成功 | POST 创建资源成功 |
| 400 | 请求错误 | 参数验证失败 |
| 401 | 未授权 | Token 无效或过期 |
| 404 | 资源不存在 | 订单/验证码不存在 |
| 500 | 服务器错误 | 数据库连接失败 |

### 常见错误示例

**参数验证失败：**
```json
{
  "message": "订单金额必须大于0"
}
```

**资源不存在：**
```json
{
  "message": "订单不存在"
}
```

**数据库错误：**
```json
{
  "message": "获取订单列表失败",
  "details": "Connection timeout"
}
```

---

## 测试示例

### 使用 curl 测试

#### 创建验证码
```bash
curl -X POST http://localhost:3000/api/admin/codes \
  -H "Content-Type: application/json" \
  -d '{
    "mode": "random",
    "quantity": 5,
    "expiresAt": "2025-12-31T23:59:59.000Z",
    "maxUses": 100,
    "description": "测试验证码"
  }'
```

#### 创建订单
```bash
curl -X POST http://localhost:3000/api/admin/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userEmail": "test@example.com",
    "amount": 9900,
    "paymentMethod": "alipay"
  }'
```

#### 更新订单状态
```bash
curl -X PATCH http://localhost:3000/api/admin/orders/{order-id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "paid"
  }'
```

#### 获取统计数据
```bash
curl http://localhost:3000/api/admin/stats
```

---

## 注意事项

1. **金额单位**：所有金额字段使用"分"作为单位
   - 99元 = 9900分
   - 前端显示时需要除以100

2. **日期格式**：统一使用 ISO 8601 格式
   - `2025-12-18T10:00:00.000Z`
   - UTC 时区

3. **验证码格式**：显示时使用 XXXX-XXXX-XXXX 格式
   - 存储时为12位字符串
   - 显示时自动添加连字符

4. **分页限制**：
   - 默认每页20条
   - 最大每页50条
   - 超过50会自动限制为50

5. **安全建议**：
   - 在生产环境中实现完整的身份验证
   - 使用 HTTPS
   - 定期轮换 service_role_key
   - 记录所有敏感操作日志

---

**最后更新：2025-12-18**
