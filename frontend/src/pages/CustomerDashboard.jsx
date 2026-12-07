import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Clock,
  Wrench,
  User,
  LogOut,
  Calendar,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Plus
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import EmptyState from '../components/EmptyState';
import { TableSkeleton } from '../components/SkeletonLoader';

const CustomerDashboard = () => {
  const { user, logout, updateProfile } = useAuth();
  const { addToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get('tab') || 'rentals';

  const [rentals, setRentals] = useState([]);
  const [orders, setOrders] = useState([]);
  const [maintenanceTickets, setMaintenanceTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [extendModalRental, setExtendModalRental] = useState(null);
  const [extendMonths, setExtendMonths] = useState(3);
  const [extendReason, setExtendReason] = useState('');

  const [returnModalRental, setReturnModalRental] = useState(null);
  const [returnPickupDate, setReturnPickupDate] = useState('');
  const [returnReason, setReturnReason] = useState('');

  const [maintenanceModalOpen, setMaintenanceModalOpen] = useState(false);
  const [maintenanceRentalId, setMaintenanceRentalId] = useState('');
  const [maintenanceType, setMaintenanceType] = useState('repair');
  const [maintenanceDesc, setMaintenanceDesc] = useState('');
  const [maintenanceSlot, setMaintenanceSlot] = useState('Morning 10 AM - 1 PM');

  // Profile Form state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || ''
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rentalsRes, ordersRes, maintRes] = await Promise.all([
        api.get('/rentals/my-rentals'),
        api.get('/orders/my-orders'),
        api.get('/maintenance/my-requests')
      ]);

      if (rentalsRes.data.success) setRentals(rentalsRes.data.data);
      if (ordersRes.data.success) setOrders(ordersRes.data.data);
      if (maintRes.data.success) setMaintenanceTickets(maintRes.data.data);
    } catch (err) {
      console.error('Dashboard data load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTabChange = (tab) => {
    setSearchParams({ tab });
  };

  // Submit Extension Request
  const handleSubmitExtension = async (e) => {
    e.preventDefault();
    if (!extendModalRental) return;

    try {
      const res = await api.post(`/rentals/${extendModalRental._id}/extend`, {
        requestedMonths: Number(extendMonths),
        reason: extendReason
      });

      if (res.data.success) {
        addToast(res.data.message, 'success');
        setExtendModalRental(null);
        setExtendReason('');
        fetchData();
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to submit extension request.', 'error');
    }
  };

  // Submit Return Request
  const handleSubmitReturn = async (e) => {
    e.preventDefault();
    if (!returnModalRental) return;

    try {
      const res = await api.post(`/rentals/${returnModalRental._id}/return`, {
        requestedPickupDate: returnPickupDate,
        reason: returnReason
      });

      if (res.data.success) {
        addToast(res.data.message, 'success');
        setReturnModalRental(null);
        setReturnReason('');
        fetchData();
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to submit return request.', 'error');
    }
  };

  // Submit Maintenance Support Request
  const handleSubmitMaintenance = async (e) => {
    e.preventDefault();
    if (!maintenanceRentalId || !maintenanceDesc) {
      addToast('Please select a rented item and describe your issue.', 'error');
      return;
    }

    try {
      const res = await api.post('/maintenance', {
        rentalId: maintenanceRentalId,
        issueType: maintenanceType,
        description: maintenanceDesc,
        preferredSlot: maintenanceSlot
      });

      if (res.data.success) {
        addToast(res.data.message, 'success');
        setMaintenanceModalOpen(false);
        setMaintenanceDesc('');
        fetchData();
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to submit maintenance ticket.', 'error');
    }
  };

  // Handle Profile Update
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    await updateProfile({
      name: profileData.name,
      phone: profileData.phone,
      address: {
        street: profileData.street,
        city: profileData.city,
        state: profileData.state,
        postalCode: profileData.postalCode
      }
    });
    setSavingProfile(false);
  };

  const activeRentalsCount = rentals.filter((r) => r.status === 'active' || r.status === 'extension_requested').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner / User Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/20">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900">{user?.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                {user?.role === 'admin' ? 'Administrator' : 'Customer Account'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-1">
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {user?.email}</span>
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {user?.phone}</span>
              {user?.address?.city && (
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {user.address.city}</span>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3 self-stretch md:self-auto">
          <button
            onClick={() => {
              if (rentals.length > 0) {
                setMaintenanceRentalId(rentals[0]._id);
              }
              setMaintenanceModalOpen(true);
            }}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
          >
            <Wrench className="w-4 h-4 text-brand-600" />
            <span>Raise Service Ticket</span>
          </button>

          <Link
            to="/catalog"
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            <span>Rent More Items</span>
          </Link>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        <button
          onClick={() => handleTabChange('rentals')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'rentals'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Active Rentals ({activeRentalsCount})</span>
        </button>

        <button
          onClick={() => handleTabChange('orders')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'orders'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Order History ({orders.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('maintenance')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'maintenance'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>Maintenance Support ({maintenanceTickets.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('profile')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'profile'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile & Address</span>
        </button>
      </div>

      {/* Tab 1: Active Rentals */}
      {activeTab === 'rentals' && (
        <div className="space-y-6">
          {loading ? (
            <TableSkeleton rows={4} />
          ) : rentals.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No Active Rentals"
              description="You do not have any active subscriptions at the moment. Browse our catalog to furnish your home."
              actionText="Explore Furniture & Appliances"
              actionLink="/catalog"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rentals.map((rental) => {
                const prod = rental.product || {};
                const startDateStr = new Date(rental.startDate).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                });
                const endDateStr = new Date(rental.endDate).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                });

                const daysRemaining = Math.max(
                  0,
                  Math.ceil((new Date(rental.endDate) - new Date()) / (1000 * 60 * 60 * 24))
                );

                return (
                  <div
                    key={rental._id}
                    className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      {/* Top status & image */}
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 relative mb-4">
                        <img
                          src={rental.productImage || prod.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80'}
                          alt={rental.productName}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
                            rental.status === 'active'
                              ? 'bg-emerald-500/90 text-white'
                              : rental.status === 'extension_requested'
                              ? 'bg-amber-500/90 text-white'
                              : rental.status === 'return_requested'
                              ? 'bg-blue-500/90 text-white'
                              : 'bg-slate-700/90 text-white'
                          }`}>
                            {rental.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <h3 className="font-bold text-slate-900 text-base line-clamp-1 mb-1">
                        {rental.productName}
                      </h3>

                      <div className="space-y-1.5 text-xs text-slate-500 py-3 border-y border-slate-100 my-3">
                        <div className="flex items-center justify-between">
                          <span>Monthly Rent:</span>
                          <span className="font-bold text-slate-900">₹{rental.monthlyRent} / mo</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Deposit Paid:</span>
                          <span className="font-semibold text-slate-700">₹{rental.securityDeposit}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Active Tenure:</span>
                          <span className="font-semibold text-slate-700">{rental.duration} Months</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>End / Renewal Date:</span>
                          <span className="font-semibold text-slate-900">{endDateStr}</span>
                        </div>
                        <div className="flex items-center justify-between text-brand-600 font-bold pt-1">
                          <span>Remaining Time:</span>
                          <span>{daysRemaining} days left</span>
                        </div>
                      </div>

                      {/* Status alerts if extension/return is in review */}
                      {rental.status === 'extension_requested' && (
                        <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 font-medium mb-3">
                          Extension request for +{rental.extensionRequest?.requestedMonths} months is currently under review by our team.
                        </div>
                      )}

                      {rental.status === 'return_requested' && (
                        <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-800 font-medium mb-3">
                          Pickup scheduled. Refund of ₹{rental.securityDeposit} will be initiated directly to your account.
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => {
                          setExtendModalRental(rental);
                          setExtendMonths(3);
                        }}
                        disabled={rental.status !== 'active'}
                        className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition disabled:opacity-50"
                      >
                        Extend Tenure
                      </button>

                      <button
                        onClick={() => {
                          setReturnModalRental(rental);
                          setReturnPickupDate(new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]);
                        }}
                        disabled={rental.status !== 'active'}
                        className="flex-1 py-2 px-3 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold transition disabled:opacity-50"
                      >
                        Return Item
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Order History */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {loading ? (
            <TableSkeleton rows={4} />
          ) : orders.length === 0 ? (
            <EmptyState
              icon={Clock}
              title="No Orders Found"
              description="You have not placed any rental orders yet."
              actionText="Browse Catalog"
              actionLink="/catalog"
            />
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const dateStr = new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                });

                return (
                  <div
                    key={order._id}
                    className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-extrabold text-slate-900 text-base">{order.orderNumber}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                            order.orderStatus === 'delivered'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-brand-50 text-brand-700'
                          }`}>
                            {order.orderStatus}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">Placed on {dateStr}</div>
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-slate-500">First Month Payable</div>
                        <div className="text-lg font-black text-slate-900">₹{order.totalPayableAmount}</div>
                      </div>
                    </div>

                    {/* Order items */}
                    <div className="divide-y divide-slate-100">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.productImage || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=150&q=80'}
                              alt={item.productName}
                              className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                            />
                            <div>
                              <div className="font-bold text-slate-800">{item.productName}</div>
                              <div className="text-slate-400">Tenure: {item.duration} Months • Qty: {item.quantity}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-slate-900">₹{item.monthlyRent}/mo</div>
                            <div className="text-slate-400">₹{item.securityDeposit} deposit</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Address Summary */}
                    <div className="pt-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-2xl flex flex-col sm:flex-row justify-between gap-2">
                      <div>
                        <span className="font-semibold text-slate-700">Delivery Address: </span>
                        <span>{order.shippingAddress?.streetAddress}, {order.shippingAddress?.city} - {order.shippingAddress?.postalCode}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">Payment: </span>
                        <span className="capitalize">{order.paymentMethod?.replace(/_/g, ' ')}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Maintenance Requests */}
      {activeTab === 'maintenance' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Complimentary Maintenance & Repairs</h2>
              <p className="text-xs text-slate-500">Every active rental includes free on-site maintenance and zero repair charges.</p>
            </div>
            <button
              onClick={() => {
                if (rentals.length > 0) setMaintenanceRentalId(rentals[0]._id);
                setMaintenanceModalOpen(true);
              }}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Raise Ticket</span>
            </button>
          </div>

          {loading ? (
            <TableSkeleton rows={3} />
          ) : maintenanceTickets.length === 0 ? (
            <EmptyState
              icon={Wrench}
              title="No Support Tickets"
              description="Have an issue with any rented furniture or appliance? Raise a ticket and our certified technician will visit your home for free."
              actionText="Raise Service Ticket"
              actionLink="#"
            />
          ) : (
            <div className="space-y-4">
              {maintenanceTickets.map((ticket) => (
                <div
                  key={ticket._id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-900 text-base capitalize">{ticket.issueType} Request</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        ticket.status === 'resolved' || ticket.status === 'closed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700">{ticket.description}</p>

                  <div className="text-xs text-slate-500 flex flex-wrap gap-4 pt-2 border-t border-slate-100">
                    <span>Product: <strong className="text-slate-800">{ticket.product?.name || ticket.rental?.productName}</strong></span>
                    <span>Preferred Slot: <strong className="text-slate-800">{ticket.preferredSlot}</strong></span>
                  </div>

                  {ticket.resolutionNotes && (
                    <div className="p-3 bg-slate-50 rounded-2xl text-xs text-slate-700 border border-slate-100">
                      <span className="font-bold text-slate-900">Resolution Update: </span>
                      <span>{ticket.resolutionNotes}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Profile & Address */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Profile & Saved Address</h2>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">Full Name</label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                required
                className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">Phone Number</label>
                <input
                  type="text"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  required
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">City</label>
                <input
                  type="text"
                  value={profileData.city}
                  onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">Street Address</label>
              <input
                type="text"
                value={profileData.street}
                onChange={(e) => setProfileData({ ...profileData, street: e.target.value })}
                className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">State</label>
                <input
                  type="text"
                  value={profileData.state}
                  onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">PIN Code</label>
                <input
                  type="text"
                  value={profileData.postalCode}
                  onChange={(e) => setProfileData({ ...profileData, postalCode: e.target.value })}
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={savingProfile}
                className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-bold shadow-md transition disabled:bg-slate-300"
              >
                {savingProfile ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 1: Extend Rental Tenure */}
      {extendModalRental && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Extend Rental Tenure</h3>
            <p className="text-xs text-slate-500">
              Extending your tenure for <strong className="text-slate-800">{extendModalRental.productName}</strong>.
            </p>

            <form onSubmit={handleSubmitExtension} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Select Extension Duration
                </label>
                <select
                  value={extendMonths}
                  onChange={(e) => setExtendMonths(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm font-semibold"
                >
                  <option value="1">+1 Month Extension</option>
                  <option value="3">+3 Months Extension</option>
                  <option value="6">+6 Months Extension</option>
                  <option value="12">+12 Months Extension</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Reason for Extension (Optional)
                </label>
                <textarea
                  value={extendReason}
                  onChange={(e) => setExtendReason(e.target.value)}
                  rows="2"
                  placeholder="e.g. Extended job contract or staying longer in city"
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setExtendModalRental(null)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs rounded-xl shadow-sm"
                >
                  Submit Extension
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Return Request & Deposit Refund */}
      {returnModalRental && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Schedule Return & Pickup</h3>
            <p className="text-xs text-slate-500">
              Requesting return for <strong className="text-slate-800">{returnModalRental.productName}</strong>. 
              Refund of <strong className="text-emerald-600">₹{returnModalRental.securityDeposit}</strong> will be processed to your account.
            </p>

            <form onSubmit={handleSubmitReturn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Preferred Pickup Date
                </label>
                <input
                  type="date"
                  value={returnPickupDate}
                  onChange={(e) => setReturnPickupDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Reason for Return
                </label>
                <textarea
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  rows="2"
                  placeholder="e.g. Relocating to hometown, lease completed"
                  required
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReturnModalRental(null)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-xl shadow-sm"
                >
                  Confirm Return
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Raise Maintenance Ticket */}
      {maintenanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Complimentary Maintenance Ticket</h3>
            <p className="text-xs text-slate-500">
              Our technician visits your home with zero inspection or service fee.
            </p>

            <form onSubmit={handleSubmitMaintenance} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Select Rental Item
                </label>
                <select
                  value={maintenanceRentalId}
                  onChange={(e) => setMaintenanceRentalId(e.target.value)}
                  required
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm font-semibold"
                >
                  {rentals.map((r) => (
                    <option key={r._id} value={r._id}>{r.productName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Type of Service
                </label>
                <select
                  value={maintenanceType}
                  onChange={(e) => setMaintenanceType(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm"
                >
                  <option value="repair">Repair / Hardware Issue</option>
                  <option value="cleaning">Sanitization / Deep Cleaning</option>
                  <option value="relocation">Relocation / Dismantling</option>
                  <option value="inspection">Routine Inspection</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Describe the Issue
                </label>
                <textarea
                  value={maintenanceDesc}
                  onChange={(e) => setMaintenanceDesc(e.target.value)}
                  rows="3"
                  required
                  placeholder="e.g. Washing machine vibration, or bed frame screw loosening"
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Preferred Technician Visit Slot
                </label>
                <select
                  value={maintenanceSlot}
                  onChange={(e) => setMaintenanceSlot(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm"
                >
                  <option value="Morning 10 AM - 1 PM">Morning 10 AM - 1 PM</option>
                  <option value="Afternoon 1 PM - 5 PM">Afternoon 1 PM - 5 PM</option>
                  <option value="Evening 5 PM - 8 PM">Evening 5 PM - 8 PM</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMaintenanceModalOpen(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs rounded-xl shadow-sm"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerDashboard;
