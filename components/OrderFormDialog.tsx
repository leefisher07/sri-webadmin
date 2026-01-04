'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { CreateOrderInput } from '@/lib/types/admin';

interface OrderFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function OrderFormDialog({ isOpen, onClose, onSuccess }: OrderFormDialogProps) {
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('alipay');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 验证
    if (!userEmail && !userPhone) {
      toast.error('请至少填写邮箱或手机号');
      return;
    }

    const amountValue = parseFloat(amount);
    if (!amountValue || amountValue <= 0) {
      toast.error('请输入有效的金额');
      return;
    }

    setLoading(true);

    try {
      const input: CreateOrderInput = {
        userEmail: userEmail.trim() || undefined,
        userPhone: userPhone.trim() || undefined,
        amount: Math.round(amountValue * 100), // 转换为分
        paymentMethod,
      };

      const response = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || '创建失败');
      }

      toast.success('订单创建成功');
      handleClose();
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || '创建失败');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setUserEmail('');
    setUserPhone('');
    setAmount('');
    setPaymentMethod('alipay');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">创建订单</h2>
            <button type="button" onClick={handleClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            {/* 用户邮箱 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                用户邮箱
              </label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 用户手机 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                用户手机
              </label>
              <input
                type="tel"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                placeholder="13800138000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">至少填写邮箱或手机号之一</p>
            </div>

            {/* 订单金额 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                订单金额（元）<span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* 支付方式 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                支付方式<span className="text-red-500">*</span>
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="alipay">支付宝</option>
                <option value="wechat">微信支付</option>
                <option value="bank_card">银行卡</option>
                <option value="other">其他</option>
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                订单创建后默认状态为"待支付"，可在列表中手动更新状态
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button type="button" onClick={handleClose} variant="outline" className="flex-1">
              取消
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  创建中...
                </>
              ) : (
                '创建'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
