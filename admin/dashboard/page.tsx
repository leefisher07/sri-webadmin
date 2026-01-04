'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { BarChart3, TrendingUp, ShoppingCart, DollarSign, Key, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { DashboardStats } from '@/lib/services/stats';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/stats');
      if (!response.ok) throw new Error('加载失败');
      const data: DashboardStats = await response.json();
      setStats(data);
    } catch (error) {
      toast.error('加载统计数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">统计报表</h2>
          <p className="text-sm text-gray-600 mt-1">查看系统使用数据和统计信息</p>
        </div>
        <Card className="p-12 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" />
          <p className="mt-4 text-gray-600">加载中...</p>
        </Card>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">统计报表</h2>
          <p className="text-sm text-gray-600 mt-1">查看系统使用数据和统计信息</p>
        </div>
        <Card className="p-12 text-center">
          <p className="text-gray-600">暂无数据</p>
        </Card>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'text-yellow-700 bg-yellow-50 border-yellow-200',
      paid: 'text-green-700 bg-green-50 border-green-200',
      failed: 'text-red-700 bg-red-50 border-red-200',
      refunded: 'text-gray-700 bg-gray-50 border-gray-200',
    };
    return colors[status as keyof typeof colors] || 'text-gray-700 bg-gray-50 border-gray-200';
  };

  const getStatusText = (status: string) => {
    const texts = {
      pending: '待支付',
      paid: '已支付',
      failed: '支付失败',
      refunded: '已退款',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const maxRevenue = Math.max(...stats.revenueTrend.map((d) => d.revenue), 1);

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">统计报表</h2>
        <p className="text-sm text-gray-600 mt-1">查看系统使用数据和统计信息</p>
      </div>

      {/* 统计卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 border-blue-200 bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium mb-1">订单总数</p>
              <p className="text-3xl font-bold text-blue-900">{stats.orders.total}</p>
              <p className="text-xs text-blue-600 mt-2">
                待支付: {stats.orders.pending} | 已支付: {stats.orders.paid}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-blue-700" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-200 bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium mb-1">总收入</p>
              <p className="text-3xl font-bold text-green-900">
                ¥{(stats.orders.paidRevenue / 100).toFixed(2)}
              </p>
              <p className="text-xs text-green-600 mt-2">
                已支付订单收入
              </p>
            </div>
            <div className="w-12 h-12 bg-green-200 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-700" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-purple-200 bg-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium mb-1">验证码总数</p>
              <p className="text-3xl font-bold text-purple-900">{stats.codes.total}</p>
              <p className="text-xs text-purple-600 mt-2">
                有效: {stats.codes.active} | 无效: {stats.codes.inactive}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
              <Key className="w-6 h-6 text-purple-700" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-orange-200 bg-orange-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium mb-1">验证码使用</p>
              <p className="text-3xl font-bold text-orange-900">{stats.codes.totalUsage}</p>
              <p className="text-xs text-orange-600 mt-2">
                平均: {stats.codes.averageUsage.toFixed(1)} 次/码
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-700" />
            </div>
          </div>
        </Card>
      </div>

      {/* 订单状态分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            订单状态分布
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">待支付</span>
              <div className="flex items-center gap-3">
                <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-500 rounded-full"
                    style={{
                      width: stats.orders.total > 0 ? `${(stats.orders.pending / stats.orders.total) * 100}%` : '0%',
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{stats.orders.pending}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">已支付</span>
              <div className="flex items-center gap-3">
                <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{
                      width: stats.orders.total > 0 ? `${(stats.orders.paid / stats.orders.total) * 100}%` : '0%',
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{stats.orders.paid}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">支付失败</span>
              <div className="flex items-center gap-3">
                <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{
                      width: stats.orders.total > 0 ? `${(stats.orders.failed / stats.orders.total) * 100}%` : '0%',
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{stats.orders.failed}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">已退款</span>
              <div className="flex items-center gap-3">
                <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-500 rounded-full"
                    style={{
                      width: stats.orders.total > 0 ? `${(stats.orders.refunded / stats.orders.total) * 100}%` : '0%',
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{stats.orders.refunded}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* 收入趋势图 */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            近7日收入趋势
          </h3>
          <div className="h-48 flex items-end justify-between gap-2">
            {stats.revenueTrend.map((point) => (
              <div key={point.date} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center">
                  <span className="text-xs text-gray-500 mb-1">
                    ¥{(point.revenue / 100).toFixed(0)}
                  </span>
                  <div className="w-full bg-gray-100 rounded-t-lg overflow-hidden relative">
                    <div
                      className="bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg transition-all"
                      style={{
                        height: `${Math.max((point.revenue / maxRevenue) * 160, 4)}px`,
                      }}
                    />
                  </div>
                </div>
                <span className="text-xs text-gray-600">
                  {format(new Date(point.date), 'MM-dd', { locale: zhCN })}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 最近订单 */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">最近订单</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  订单号
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  金额
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  创建时间
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    暂无订单
                  </td>
                </tr>
              ) : (
                stats.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <code className="text-sm font-mono text-gray-900">{order.order_number}</code>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ¥{(order.amount / 100).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {format(new Date(order.created_at), 'yyyy-MM-dd HH:mm', { locale: zhCN })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
