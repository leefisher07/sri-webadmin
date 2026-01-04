'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Loader2, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { CreateCodeInput, CreateCodeResult } from '@/lib/types/codes';

interface CodeFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CodeFormDialog({ isOpen, onClose, onSuccess }: CodeFormDialogProps) {
  const [mode, setMode] = useState<'random' | 'custom'>('random');
  const [plainCode, setPlainCode] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [expiresAt, setExpiresAt] = useState('');
  const [maxUses, setMaxUses] = useState(100);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CreateCodeResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!expiresAt) {
      toast.error('请选择过期时间');
      return;
    }

    if (mode === 'custom' && !plainCode.trim()) {
      toast.error('请输入自定义验证码');
      return;
    }

    setLoading(true);

    try {
      const input: CreateCodeInput = {
        mode,
        expiresAt,
        maxUses,
        description: description.trim() || undefined,
        ...(mode === 'custom' && { plainCode: plainCode.trim() }),
        ...(mode === 'random' && { quantity }),
      };

      const response = await fetch('/api/admin/codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || '创建失败');
      }

      const data: CreateCodeResult = await response.json();
      setResult(data);
      toast.success(`成功创建 ${data.plainCodes.length} 个验证码`);
    } catch (error: any) {
      toast.error(error.message || '创建失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(index);
      toast.success('已复制到剪贴板');
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      toast.error('复制失败');
    }
  };

  const handleCopyAll = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.plainCodes.join('\n'));
      toast.success('已复制所有验证码');
    } catch (error) {
      toast.error('复制失败');
    }
  };

  const handleClose = () => {
    if (result) {
      onSuccess();
    }
    setMode('random');
    setPlainCode('');
    setQuantity(1);
    setExpiresAt('');
    setMaxUses(100);
    setDescription('');
    setResult(null);
    onClose();
  };

  // 如果已生成验证码，显示结果
  if (result) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">验证码生成成功</h2>
              <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-medium">
                  成功生成 {result.plainCodes.length} 个验证码
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">验证码列表</label>
                  <Button variant="outline" size="sm" onClick={handleCopyAll}>
                    <Copy className="w-4 h-4 mr-2" />
                    复制全部
                  </Button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 max-h-64 overflow-y-auto">
                  {result.plainCodes.map((code, index) => (
                    <div key={index} className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                      <code className="text-lg font-mono font-bold text-gray-900">{code}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(code, index)}
                        className="text-blue-600"
                      >
                        {copiedIndex === index ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  ⚠️ 请妥善保存这些验证码，关闭后将无法再次查看明文
                </p>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleClose} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  确定
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // 显示创建表单
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">创建验证码</h2>
            <button type="button" onClick={handleClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            {/* 模式选择 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">生成模式</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMode('random')}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                    mode === 'random'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  随机生成
                </button>
                <button
                  type="button"
                  onClick={() => setMode('custom')}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                    mode === 'custom'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  自定义
                </button>
              </div>
            </div>

            {/* 自定义验证码 */}
            {mode === 'custom' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">验证码</label>
                <input
                  type="text"
                  value={plainCode}
                  onChange={(e) => setPlainCode(e.target.value.toUpperCase())}
                  placeholder="输入自定义验证码（至少6位）"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  maxLength={20}
                />
              </div>
            )}

            {/* 数量 */}
            {mode === 'random' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">生成数量</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                  min="1"
                  max="100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* 过期时间 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">过期时间</label>
              <input
                type="datetime-local"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 最大使用次数 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">最大使用次数</label>
              <input
                type="number"
                value={maxUses}
                onChange={(e) => setMaxUses(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 备注 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">备注（可选）</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="输入备注信息"
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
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
