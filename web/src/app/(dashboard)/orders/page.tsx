'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import {
  Plus,
  Search,
  Filter,
  Package,
  CreditCard,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Phone,
  ShoppingCart,
  MoreHorizontal,
} from 'lucide-react';

interface Order {
  id: string;
  customer_phone: string;
  customer_name: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  payment_status: string;
  shipping_status: string;
  shipping_address: string;
  notes: string;
  closed_by: string | null;
  closed_at: string;
  created_at: string;
}

export default function OrdersPage() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPayment, setFilterPayment] = useState<string>('all');
  const [filterShipping, setFilterShipping] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      let query = supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      const { data, error } = await query;

      if (!error && data) {
        setOrders(data as Order[]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <span className="px-2 py-1 bg-[#00B894] text-white rounded-full text-xs font-medium">Lunas</span>;
      case 'pending':
        return <span className="px-2 py-1 bg-[#FDCB6E] text-gray-800 rounded-full text-xs font-medium">Pending</span>;
      case 'failed':
        return <span className="px-2 py-1 bg-[#E17055] text-white rounded-full text-xs font-medium">Gagal</span>;
      default:
        return <span className="px-2 py-1 bg-gray-400 text-white rounded-full text-xs font-medium">-</span>;
    }
  };

  const getShippingStatusBadge = (status: string) => {
    switch (status) {
      case 'shipped':
        return <span className="px-2 py-1 bg-[#00CEC9] text-white rounded-full text-xs font-medium">Dikirim</span>;
      case 'not_sent':
        return <span className="px-2 py-1 bg-gray-400 text-white rounded-full text-xs font-medium">Belum Kirim</span>;
      default:
        return <span className="px-2 py-1 bg-gray-400 text-white rounded-full text-xs font-medium">-</span>;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('orders.title')}</h1>
          <p className="text-gray-500 mt-1">{orders.length} order</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
            <Plus className="w-4 h-4" />
            {t('orders.new')}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('common.search')}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
          />
        </div>
        <select
          value={filterPayment}
          onChange={(e) => setFilterPayment(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
        >
          <option value="all">Semua Status Pembayaran</option>
          <option value="paid">Lunas</option>
          <option value="pending">Pending</option>
          <option value="failed">Gagal</option>
        </select>
        <select
          value={filterShipping}
          onChange={(e) => setFilterShipping(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
        >
          <option value="all">Semua Status Pengiriman</option>
          <option value="shipped">Dikirim</option>
          <option value="not_sent">Belum Kirim</option>
        </select>
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada order</h3>
          <p className="text-gray-500 mb-4">Order dari WhatsApp closing akan muncul di sini</p>
          <button className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
            {t('orders.new')}
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Produk
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pembayaran
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pengiriman
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders
                  .filter((o) => {
                    if (searchQuery) {
                      return (
                        o.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        o.customer_phone.includes(searchQuery) ||
                        o.product_name?.toLowerCase().includes(searchQuery.toLowerCase())
                      );
                    }
                    if (filterPayment !== 'all' && o.payment_status !== filterPayment) return false;
                    if (filterShipping !== 'all' && o.shipping_status !== filterShipping) return false;
                    return true;
                  })
                  .map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900">#{order.id.slice(0, 8).toUpperCase()}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white text-xs font-bold">
                              {order.customer_name?.charAt(0) || '?'}
                            </div>
                            <span className="font-medium text-gray-900">{order.customer_name || '-'}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-0.5 text-sm text-gray-500">
                            <Phone className="w-3 h-3" />
                            {order.customer_phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{order.product_name || '-'}</p>
                          <p className="text-sm text-gray-500">x{order.quantity}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="font-semibold text-gray-900">{formatCurrency(order.total_amount)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {getPaymentStatusBadge(order.payment_status)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {getShippingStatusBadge(order.shipping_status)}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-sm text-gray-500">
                        {formatDate(order.created_at)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <CheckCircle2 className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
