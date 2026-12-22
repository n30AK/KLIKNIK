'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import {
  Plus,
  Search,
  Filter,
  Package,
  Tag,
  DollarSign,
  ShoppingCart,
  MoreHorizontal,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  sku: string;
  cost_price: number;
  selling_price: number;
  margin_percentage: number;
  stock_quantity: number;
  supplier_name: string;
  image_url: string;
  is_active: boolean;
}

export default function ProductsPage() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      let query = supabase.from('products').select('*').order('created_at', { ascending: false });

      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      const { data, error } = await query;

      if (!error && data) {
        setProducts(data as Product[]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    // Would fetch categories from database or compute from products
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 50) return 'text-[#00B894]';
    if (margin >= 30) return 'text-[#00CEC9]';
    if (margin >= 10) return 'text-[#FDCB6E]';
    return 'text-[#E17055]';
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <span className="px-2 py-1 bg-[#00B894] text-white rounded-full text-xs font-medium">
        Aktif
      </span>
    ) : (
      <span className="px-2 py-1 bg-gray-400 text-white rounded-full text-xs font-medium">
        Nonaktif
      </span>
    );
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('products.title')}</h1>
          <p className="text-gray-500 mt-1">{products.length} produk</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            {t('products.comparePrices')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
            <Plus className="w-4 h-4" />
            {t('products.new')}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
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
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
        >
          <option value="all">Semua Kategori</option>
          <option value="aksesoris">Aksesoris</option>
          <option value="pakaian">Pakaian</option>
          <option value="elektronik">Elektronik</option>
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
              <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada produk</h3>
          <p className="text-gray-500 mb-4">Tambahkan produk pertama Anda untuk memulai</p>
          <button className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
            {t('products.new')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products
            .filter((p) => {
              if (filterCategory === 'all') return true;
              return p.category?.toLowerCase() === filterCategory.toLowerCase();
            })
            .filter((p) =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.description?.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((product) => (
              <div key={product.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Image */}
                <div className="h-40 bg-gray-100 relative">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    {getStatusBadge(product.is_active)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                    <Tag className="w-4 h-4 text-gray-400" />
                  </div>

                  {product.sku && (
                    <p className="text-xs text-gray-500 mb-2">SKU: {product.sku}</p>
                  )}

                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {product.description || 'Tidak ada deskripsi'}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-[#6C5CE7]">
                        {formatCurrency(product.selling_price)}
                      </p>
                      <p className="text-xs text-gray-400">
                        Harga beli: {formatCurrency(product.cost_price)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${getMarginColor(product.margin_percentage || 0)}`}>
                        Margin: {product.margin_percentage?.toFixed(0) || 0}%
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Stok: {product.stock_quantity} pcs
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Supplier: {product.supplier_name || '-'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <ShoppingCart className="w-4 h-4 text-gray-500" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
