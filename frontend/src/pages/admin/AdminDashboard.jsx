import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  RotateCcw,
  Wrench,
  Users,
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  Eye,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  Search,
  Filter,
  DollarSign
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { TableSkeleton } from '../../components/SkeletonLoader';

const AdminDashboard = () => {
  const { user, isAdmin, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  // Data states
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Modals state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    type: 'furniture',
    description: '',
    monthlyRent: '',
    securityDeposit: '',
    stock: 10,
    imageUrl: '',
    deliveryDays: '2 - 3 Days',
    featured: false,
    condition: 'Mint Condition'
  });

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    type: 'furniture',
    icon: 'Package',
    description: '',
    image: ''
  });

  const [returnProcessRental, setReturnProcessRental] = useState(null);
  const [refundAmount, setRefundAmount] = useState('');

  const [ticketModal, setTicketModal] = useState(null);
  const [ticketStatus, setTicketStatus] = useState('in_progress');
  const [ticketNotes, setTicketNotes] = useState('');

  // Initial load
  const loadAllAdminData = async () => {
    try {
      setLoading(true);
      const [
        statsRes,
        prodRes,
        catRes,
        ordersRes,
        rentalsRes,
        maintRes,
        custRes
      ] = await Promise.all([
        api.get('/admin/dashboard-stats'),
        api.get('/products'),
        api.get('/categories'),
        api.get('/orders'),
        api.get('/rentals'),
        api.get('/maintenance'),
        api.get('/admin/customers')
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (prodRes.data.success) setProducts(prodRes.data.data);
      if (catRes.data.success) setCategories(catRes.data.data);
      if (ordersRes.data.success) setOrders(ordersRes.data.data);
      if (rentalsRes.data.success) setRentals(rentalsRes.data.data);
      if (maintRes.data.success) setMaintenance(maintRes.data.data);
      if (custRes.data.success) setCustomers(custRes.data.data);
    } catch (err) {
      console.error('Failed to load admin data:', err);
      addToast('Error loading administrative data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) {
      addToast('Admin access required.', 'error');
      navigate('/login');
      return;
    }
    loadAllAdminData();
  }, [isAdmin]);

  // Product CRUD Handlers
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: categories[0]?._id || '',
      type: 'furniture',
      description: '',
      monthlyRent: '',
      securityDeposit: '',
      stock: 10,
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      deliveryDays: '2 - 3 Days',
      featured: false,
      condition: 'Mint Condition'
    });
    setProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category?._id || prod.category,
      type: prod.type,
      description: prod.description,
      monthlyRent: prod.monthlyRent,
      securityDeposit: prod.securityDeposit,
      stock: prod.stock,
      imageUrl: prod.images?.[0] || '',
      deliveryDays: prod.deliveryDays || '2 - 3 Days',
      featured: prod.featured || false,
      condition: prod.condition || 'Mint Condition'
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        monthlyRent: Number(productForm.monthlyRent),
        securityDeposit: Number(productForm.securityDeposit),
        stock: Number(productForm.stock),
        images: [productForm.imageUrl]
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, payload);
        addToast('Product updated successfully', 'success');
      } else {
        await api.post('/products', payload);
        addToast('New product added to inventory', 'success');
      }

      setProductModalOpen(false);
      loadAllAdminData();
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      addToast('Product deleted from catalog', 'info');
      loadAllAdminData();
    } catch (err) {
      addToast('Failed to delete product', 'error');
    }
  };

  // Category Handlers
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', categoryForm);
      addToast('Category created', 'success');
      setCategoryModalOpen(false);
      setCategoryForm({ name: '', type: 'furniture', icon: 'Package', description: '', image: '' });
      loadAllAdminData();
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to create category', 'error');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      addToast('Category deleted', 'info');
      loadAllAdminData();
    } catch (err) {
      addToast(err.response?.data?.message || 'Cannot delete category with active products', 'error');
    }
  };

  // Order status update
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      addToast(`Order marked as ${newStatus}`, 'success');
      loadAllAdminData();
    } catch (err) {
      addToast('Failed to update order status', 'error');
    }
  };

  // Rental Extension Approval
  const handleExtensionDecision = async (rentalId, decision) => {
    try {
      await api.put(`/rentals/${rentalId}/extension-approval`, { decision });
      addToast(`Extension request ${decision}!`, 'success');
      loadAllAdminData();
    } catch (err) {
      addToast('Failed to process extension decision', 'error');
    }
  };

  // Rental Return Processing
  const handleProcessReturn = async (e) => {
    e.preventDefault();
    if (!returnProcessRental) return;

    try {
      await api.put(`/rentals/${returnProcessRental._id}/process-return`, {
        depositRefundAmount: Number(refundAmount),
        refundStatus: 'processed'
      });
      addToast(`Rental returned and ₹${refundAmount} refund processed!`, 'success');
      setReturnProcessRental(null);
      loadAllAdminData();
    } catch (err) {
      addToast('Failed to process return', 'error');
    }
  };

  // Maintenance Ticket Update
  const handleUpdateTicket = async (e) => {
    e.preventDefault();
    if (!ticketModal) return;

    try {
      await api.put(`/maintenance/${ticketModal._id}`, {
        status: ticketStatus,
        resolutionNotes: ticketNotes
      });
      addToast('Ticket updated successfully', 'success');
      setTicketModal(null);
      loadAllAdminData();
    } catch (err) {
      addToast('Failed to update ticket', 'error');
    }
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products & Inventory', icon: Package, count: products.length },
    { id: 'categories', label: 'Categories', icon: Layers, count: categories.length },
    { id: 'orders', label: 'Customer Orders', icon: ShoppingBag, count: orders.length },
    { id: 'rentals', label: 'Active Rentals & Returns', icon: RotateCcw, count: rentals.length },
    { id: 'maintenance', label: 'Maintenance Support', icon: Wrench, count: maintenance.filter(m => m.status === 'open' || m.status === 'in_progress').length },
    { id: 'customers', label: 'Customers', icon: Users, count: customers.length },
    { id: 'analytics', label: 'Revenue Analytics', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      
      {/* Admin Top Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-500 text-white flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight">RentEase Admin Console</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500 text-white uppercase">Live</span>
            </div>
            <p className="text-[11px] text-slate-400">Inventory, Orders & Subscription Management</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            target="_blank"
            className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg transition"
          >
            <span>Customer Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 bg-slate-800/80 px-3 py-1.5 rounded-lg transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin Body: Sidebar + Active View */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Admin Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-3 shadow-sm space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition text-left ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-slate-800 text-brand-300' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Content View */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: OVERVIEW METRICS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                  <div className="text-xs text-slate-400 font-bold uppercase">Monthly Revenue (MRR)</div>
                  <div className="text-2xl font-black text-brand-600 mt-2">
                    ₹{stats?.monthlyRevenue?.toLocaleString('en-IN') || '0'}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">From active monthly rentals</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                  <div className="text-xs text-slate-400 font-bold uppercase">Active Rentals</div>
                  <div className="text-2xl font-black text-slate-900 mt-2">
                    {stats?.activeRentals || 0}
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">Deployed in homes</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                  <div className="text-xs text-slate-400 font-bold uppercase">Total Orders</div>
                  <div className="text-2xl font-black text-slate-900 mt-2">
                    {stats?.totalOrders || 0}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Lifetime rental orders</div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                  <div className="text-xs text-slate-400 font-bold uppercase">Deposits Held</div>
                  <div className="text-2xl font-black text-slate-900 mt-2">
                    ₹{stats?.totalSecurityDepositsHeld?.toLocaleString('en-IN') || '0'}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">100% refundable escrow</div>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-base">Recent Rental Orders</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-brand-600">
                    View All Orders →
                  </button>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {stats?.recentOrders?.map((ord) => (
                    <div key={ord._id} className="py-3 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{ord.orderNumber}</div>
                        <div className="text-slate-500">{ord.shippingAddress?.fullName} • {ord.shippingAddress?.city}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-slate-900">₹{ord.totalPayableAmount}</div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-brand-50 text-brand-700">
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category distribution */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-base">Category Utilization</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {stats?.categoryStats?.map((c) => (
                    <div key={c.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="font-bold text-slate-800 text-xs">{c.name}</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {c.productsCount} products • {c.activeRentalsCount} active rentals
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Product Inventory</h3>
                  <p className="text-xs text-slate-500">Manage catalog products, monthly rents, deposits, and stock.</p>
                </div>
                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Table of Products */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-semibold">
                    <tr>
                      <th className="p-3 rounded-l-xl">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Monthly Rent</th>
                      <th className="p-3">Deposit</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 rounded-r-xl text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p._id} className="hover:bg-slate-50/50">
                        <td className="p-3 flex items-center gap-3">
                          <img
                            src={p.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=100&q=80'}
                            alt={p.name}
                            className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                          />
                          <div className="max-w-xs">
                            <div className="font-bold text-slate-900 truncate">{p.name}</div>
                            <div className="text-[10px] text-slate-400 capitalize">{p.condition}</div>
                          </div>
                        </td>
                        <td className="p-3 font-medium text-slate-700">{p.category?.name || 'N/A'}</td>
                        <td className="p-3 font-bold text-slate-900">₹{p.monthlyRent}/mo</td>
                        <td className="p-3 text-slate-600">₹{p.securityDeposit}</td>
                        <td className="p-3 font-semibold text-slate-800">{p.stock} units</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            p.isAvailable && p.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {p.isAvailable && p.stock > 0 ? 'Available' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditProduct(p)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p._id)}
                              className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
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

          {/* TAB 3: CATEGORY MANAGEMENT */}
          {activeTab === 'categories' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Category Management</h3>
                  <p className="text-xs text-slate-500">Configure furniture & appliance categories.</p>
                </div>
                <button
                  onClick={() => setCategoryModalOpen(true)}
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map((cat) => (
                  <div key={cat._id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{cat.name}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-white text-slate-600">
                          {cat.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{cat.itemCount || 0} active products assigned</p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(cat._id)}
                      className="p-2 text-rose-500 hover:bg-rose-100 rounded-xl transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ORDER MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-lg">Order Management</h3>
                <p className="text-xs text-slate-500">Track and advance rental order fulfillment status.</p>
              </div>

              <div className="space-y-4">
                {orders.map((ord) => (
                  <div key={ord._id} className="p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-extrabold text-slate-900">{ord.orderNumber}</span>
                          <span className="text-xs text-slate-500">• {ord.shippingAddress?.fullName} ({ord.shippingAddress?.phone})</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          Delivery: {ord.shippingAddress?.streetAddress}, {ord.shippingAddress?.city}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-500">Status:</span>
                        <select
                          value={ord.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(ord._id, e.target.value)}
                          className="text-xs font-bold p-1.5 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer"
                        >
                          <option value="placed">Placed</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="dispatched">Dispatched</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 pt-2 border-t border-slate-100 text-xs">
                      {ord.items?.map((it, i) => (
                        <div key={i} className="py-1.5 flex justify-between">
                          <span>{it.productName} (Tenure: {it.duration} Mo x {it.quantity})</span>
                          <span className="font-semibold text-slate-800">Rent: ₹{it.monthlyRent}/mo | Dep: ₹{it.securityDeposit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: RENTAL MANAGEMENT */}
          {activeTab === 'rentals' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-lg">Active Subscriptions & Returns</h3>
                <p className="text-xs text-slate-500">Approve tenure extensions and process security deposit refunds on returns.</p>
              </div>

              <div className="space-y-4">
                {rentals.map((r) => (
                  <div key={r._id} className="p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{r.productName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            r.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : r.status === 'extension_requested'
                              ? 'bg-amber-50 text-amber-700'
                              : r.status === 'return_requested'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {r.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          Subscriber: {r.user?.name} ({r.user?.email}) • Monthly: ₹{r.monthlyRent} • Deposit: ₹{r.securityDeposit}
                        </div>
                      </div>

                      {/* Extension Decision Buttons if pending */}
                      {r.status === 'extension_requested' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleExtensionDecision(r._id, 'approved')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
                          >
                            Approve (+{r.extensionRequest?.requestedMonths} Mo)
                          </button>
                          <button
                            onClick={() => handleExtensionDecision(r._id, 'rejected')}
                            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-bold"
                          >
                            Reject
                          </button>
                        </div>
                      )}

                      {/* Process Return Button if return requested */}
                      {r.status === 'return_requested' && (
                        <button
                          onClick={() => {
                            setReturnProcessRental(r);
                            setRefundAmount(r.securityDeposit);
                          }}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
                        >
                          Process Return & Refund
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: MAINTENANCE MANAGEMENT */}
          {activeTab === 'maintenance' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-lg">Maintenance Complaints & Tickets</h3>
                <p className="text-xs text-slate-500">Track on-site repair visits and update resolution notes.</p>
              </div>

              <div className="space-y-4">
                {maintenance.map((m) => (
                  <div key={m._id} className="p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm capitalize">{m.issueType} Ticket</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            m.status === 'resolved' || m.status === 'closed'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}>
                            {m.status}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          Customer: {m.user?.name} ({m.user?.phone}) • Slot: {m.preferredSlot}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setTicketModal(m);
                          setTicketStatus(m.status);
                          setTicketNotes(m.resolutionNotes || '');
                        }}
                        className="px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-lg self-start sm:self-auto"
                      >
                        Update Ticket
                      </button>
                    </div>

                    <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl">{m.description}</p>
                    {m.resolutionNotes && (
                      <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-lg font-medium">
                        Resolution: {m.resolutionNotes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-lg">Registered Customers</h3>
                <p className="text-xs text-slate-500">View customer subscription activity and details.</p>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {customers.map((c) => (
                  <div key={c._id} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{c.name}</div>
                      <div className="text-slate-500">{c.email} • {c.phone}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-800">
                        {c.activeRentalCount || 0} active rentals • {c.orderCount || 0} orders
                      </div>
                      <span className="text-[10px] text-slate-400 capitalize">{c.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: ANALYTICS & REPORTS */}
          {activeTab === 'analytics' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-lg">Financial & Rental Analytics</h3>
                <p className="text-xs text-slate-500">Comprehensive breakdown of recurring revenue and asset performance.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-xs text-slate-500 font-bold uppercase">Estimated Annual Run Rate (ARR)</div>
                  <div className="text-3xl font-black text-brand-600 mt-2">
                    ₹{((stats?.monthlyRevenue || 0) * 12).toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Based on current monthly subscription volume</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-xs text-slate-500 font-bold uppercase">Lifetime Transaction Volume</div>
                  <div className="text-3xl font-black text-slate-900 mt-2">
                    ₹{(stats?.totalLifetimeTransactions || 0).toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">First-month rentals + security deposits cleared</p>
                </div>
              </div>

              {/* Monthly Revenue Trend Bars */}
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-4">6-Month Revenue Trajectory (₹ INR)</h4>
                <div className="space-y-3">
                  {stats?.revenueTrends?.map((tr, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs">
                      <span className="w-12 text-slate-500 font-semibold">{tr.month}</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                        <div
                          className="bg-brand-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, Math.max(15, (tr.revenue / ((stats?.monthlyRevenue || 10000) * 1.2)) * 100))}%` }}
                        />
                      </div>
                      <span className="w-20 text-right font-bold text-slate-800">₹{tr.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {editingProduct ? 'Edit Product' : 'Add New Rental Product'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Product Title</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                  placeholder="e.g. Ergonomic Dual-Motor Standing Desk"
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    required
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Type</label>
                  <select
                    value={productForm.type}
                    onChange={(e) => setProductForm({ ...productForm, type: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  >
                    <option value="furniture">Furniture</option>
                    <option value="appliances">Appliances</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Monthly Rent (₹)</label>
                  <input
                    type="number"
                    value={productForm.monthlyRent}
                    onChange={(e) => setProductForm({ ...productForm, monthlyRent: e.target.value })}
                    required
                    placeholder="e.g. 799"
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Security Deposit (₹)</label>
                  <input
                    type="number"
                    value={productForm.securityDeposit}
                    onChange={(e) => setProductForm({ ...productForm, securityDeposit: e.target.value })}
                    required
                    placeholder="e.g. 1200"
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Available Units (Stock)</label>
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    required
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-700 mb-1">Condition</label>
                  <select
                    value={productForm.condition}
                    onChange={(e) => setProductForm({ ...productForm, condition: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                  >
                    <option value="Mint Condition">Mint Condition</option>
                    <option value="Brand New">Brand New</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  required
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Description</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  rows="3"
                  required
                  placeholder="Detailed specifications, dimensions, and material..."
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD CATEGORY */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Add Category</h3>
            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Category Name</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  required
                  placeholder="e.g. Recliners"
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Type</label>
                <select
                  value={categoryForm.type}
                  onChange={(e) => setCategoryForm({ ...categoryForm, type: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                >
                  <option value="furniture">Furniture</option>
                  <option value="appliances">Appliances</option>
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={categoryForm.image}
                  onChange={(e) => setCategoryForm({ ...categoryForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PROCESS RETURN & REFUND */}
      {returnProcessRental && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Process Return & Refund</h3>
            <p className="text-xs text-slate-500">
              Complete pickup and issue deposit refund for <strong className="text-slate-800">{returnProcessRental.productName}</strong>.
            </p>

            <form onSubmit={handleProcessReturn} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Deposit Refund Amount (₹)</label>
                <input
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  required
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-bold"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReturnProcessRental(null)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm"
                >
                  Confirm Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: UPDATE TICKET */}
      {ticketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Update Maintenance Ticket</h3>
            <form onSubmit={handleUpdateTicket} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Status</label>
                <select
                  value={ticketStatus}
                  onChange={(e) => setTicketStatus(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress (Technician Assigned)</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-700 mb-1">Resolution Notes</label>
                <textarea
                  value={ticketNotes}
                  onChange={(e) => setTicketNotes(e.target.value)}
                  rows="3"
                  placeholder="e.g. Technician Ramesh visited on 24th Nov, tightened bed frame bolts and lubricated joints."
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTicketModal(null)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
