import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Image,
  ShoppingCart,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Send,
  Upload,
  ChevronLeft,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Service, PortfolioItem, Order } from '@/types';

// Admin Login Component
function AdminLogin({ onLogin }: { onLogin: (password: string) => boolean }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const success = onLogin(password);
      if (!success) {
        setError('Invalid password');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-white flex items-center justify-center mx-auto mb-6">
            <span className="text-black font-bold text-2xl">D</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Sign in to manage your website</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label htmlFor="password" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
              placeholder="Enter admin password"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-white text-black font-medium hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-8 text-gray-600 text-sm">
          Default password: admin123
        </p>
      </div>
    </div>
  );
}

// Dashboard Overview Component
function DashboardOverview() {
  const { orders, services, portfolio, messages, settings } = useApp();

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: ShoppingCart },
    { label: 'Pending', value: orders.filter((o) => o.status === 'pending').length, icon: Clock },
    { label: 'Services', value: services.length, icon: Briefcase },
    { label: 'Portfolio', value: portfolio.length, icon: Image },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 p-6 hover:border-black transition-colors duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-black">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-black">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Service</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    No orders yet
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-black">{order.customerName}</p>
                        <p className="text-sm text-gray-500">{order.customerEmail}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{order.serviceName}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs uppercase tracking-wider font-medium ${
                          order.status === 'completed'
                            ? 'bg-black text-white'
                            : order.status === 'in_progress'
                            ? 'bg-gray-800 text-white'
                            : order.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {order.status === 'completed' && <CheckCircle className="h-3 w-3" />}
                        {order.status === 'in_progress' && <Clock className="h-3 w-3" />}
                        {order.status === 'pending' && <AlertCircle className="h-3 w-3" />}
                        {order.status === 'cancelled' && <XCircle className="h-3 w-3" />}
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-black mb-4">Website Info</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Site Name</span>
              <span className="font-medium text-black">{settings.siteName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Email</span>
              <span className="font-medium text-black">{settings.email}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Phone</span>
              <span className="font-medium text-black">{settings.phone}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-black mb-4">Unread Messages</h3>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Total unread</span>
            <span className="text-4xl font-bold text-black">
              {messages.filter((m) => !m.read && m.sender === 'customer').length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Services Management Component
function ServicesManagement() {
  const { services, addService, updateService, deleteService } = useApp();
  const [isEditing, setIsEditing] = useState<Service | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    priceRange: '',
    description: '',
    features: [''],
    icon: 'Layout',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      features: formData.features.filter((f) => f.trim() !== ''),
    };

    if (isEditing) {
      updateService(isEditing.id, data);
      setIsEditing(null);
    } else {
      addService(data);
      setIsAdding(false);
    }
    setFormData({ title: '', priceRange: '', description: '', features: [''], icon: 'Layout' });
  };

  const handleEdit = (service: Service) => {
    setIsEditing(service);
    setFormData({
      title: service.title,
      priceRange: service.priceRange,
      description: service.description,
      features: [...service.features, ''],
      icon: service.icon,
    });
  };

  const addFeatureField = () => {
    setFormData({ ...formData, features: [...formData.features, ''] });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">Services</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {(isAdding || isEditing) && (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-6">
            {isEditing ? 'Edit Service' : 'Add New Service'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Price Range</label>
              <input
                type="text"
                value={formData.priceRange}
                onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                required
                placeholder="$150 - $350"
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Features</label>
            {formData.features.map((feature, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => updateFeature(index, e.target.value)}
                  placeholder="Feature description"
                  className="flex-1 px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="p-3 text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addFeatureField}
              className="text-sm text-gray-600 hover:text-black transition-colors"
            >
              + Add Feature
            </button>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors">
              {isEditing ? 'Update Service' : 'Add Service'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setIsEditing(null);
                setFormData({ title: '', priceRange: '', description: '', features: [''], icon: 'Layout' });
              }}
              className="px-6 py-3 border border-gray-200 hover:border-black transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-200 p-6 hover:border-black transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-black">{service.title}</h3>
                <p className="text-lg font-bold text-black">{service.priceRange}</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(service)}
                  className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteService(service.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">{service.description}</p>
            <ul className="space-y-1">
              {service.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                  <span className="w-1 h-1 bg-gray-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Portfolio Management Component
function PortfolioManagement() {
  const { portfolio, addPortfolioItem, updatePortfolioItem, deletePortfolioItem } = useApp();
  const [isEditing, setIsEditing] = useState<PortfolioItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: [''],
    imageUrl: '',
    category: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      technologies: formData.technologies.filter((t) => t.trim() !== ''),
    };

    if (isEditing) {
      updatePortfolioItem(isEditing.id, data);
      setIsEditing(null);
    } else {
      addPortfolioItem(data);
      setIsAdding(false);
    }
    setFormData({ title: '', description: '', technologies: [''], imageUrl: '', category: '' });
  };

  const handleEdit = (item: PortfolioItem) => {
    setIsEditing(item);
    setFormData({
      title: item.title,
      description: item.description,
      technologies: [...item.technologies, ''],
      imageUrl: item.imageUrl,
      category: item.category,
    });
  };

  const addTechField = () => {
    setFormData({ ...formData, technologies: [...formData.technologies, ''] });
  };

  const updateTech = (index: number, value: string) => {
    const newTechs = [...formData.technologies];
    newTechs[index] = value;
    setFormData({ ...formData, technologies: newTechs });
  };

  const removeTech = (index: number) => {
    const newTechs = formData.technologies.filter((_, i) => i !== index);
    setFormData({ ...formData, technologies: newTechs });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">Portfolio</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {(isAdding || isEditing) && (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-6">
            {isEditing ? 'Edit Project' : 'Add New Project'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
                placeholder="E-commerce, Web App, etc."
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              required
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-4">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Technologies</label>
            {formData.technologies.map((tech, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tech}
                  onChange={(e) => updateTech(index, e.target.value)}
                  placeholder="React, Node.js, etc."
                  className="flex-1 px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => removeTech(index)}
                  className="p-3 text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addTechField}
              className="text-sm text-gray-600 hover:text-black transition-colors"
            >
              + Add Technology
            </button>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors">
              {isEditing ? 'Update Project' : 'Add Project'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setIsEditing(null);
                setFormData({ title: '', description: '', technologies: [''], imageUrl: '', category: '' });
              }}
              className="px-6 py-3 border border-gray-200 hover:border-black transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolio.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200 overflow-hidden hover:border-black transition-colors">
            <div className="relative h-48">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white text-black text-xs uppercase tracking-widest">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-black">{item.title}</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deletePortfolioItem(item.id)}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3">{item.description}</p>
              <div className="flex flex-wrap gap-1">
                {item.technologies.map((tech, idx) => (
                  <span key={idx} className="px-2 py-1 bg-gray-100 text-xs text-gray-600">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Orders Management Component
function OrdersManagement() {
  const { orders, updateOrderStatus, deleteOrder, getMessagesByOrderId, sendMessage } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedOrder]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOrder && messageText.trim()) {
      sendMessage(selectedOrder.id, 'admin', messageText);
      setMessageText('');
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-black text-white';
      case 'in_progress':
        return 'bg-gray-800 text-white';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (selectedOrder) {
    const messages = getMessagesByOrderId(selectedOrder.id);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSelectedOrder(null)}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="text-2xl font-bold text-black">Order Details</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Info */}
          <div className="bg-white border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-6">Order Information</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Customer</span>
                <span className="font-medium">{selectedOrder.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">{selectedOrder.customerEmail}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Service</span>
                <span className="font-medium">{selectedOrder.serviceName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Status</span>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as Order['status'])}
                  className={`px-3 py-1 text-xs uppercase tracking-wider font-medium ${getStatusColor(selectedOrder.status)}`}
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Date</span>
                <span className="font-medium">
                  {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            {selectedOrder.message && (
              <div className="mt-6 p-4 bg-gray-50">
                <p className="text-sm text-gray-600">{selectedOrder.message}</p>
              </div>
            )}
          </div>

          {/* Chat */}
          <div className="bg-white border border-gray-200 flex flex-col h-[500px]">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">Chat with Customer</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <p className="text-center text-gray-500">No messages yet</p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-3 ${
                        msg.sender === 'admin'
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-black'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="p-3 bg-black text-white hover:bg-gray-800 transition-colors"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Orders</h2>

      <div className="bg-white border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Service</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Date</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No orders yet
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-black">{order.customerName}</p>
                        <p className="text-sm text-gray-500">{order.customerEmail}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{order.serviceName}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs uppercase tracking-wider font-medium ${getStatusColor(order.status)}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteOrder(order.id)}
                          className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Settings Component
function SettingsManagement() {
  const { settings, updateSettings, updateLogo } = useApp();
  const [formData, setFormData] = useState(settings);
  const [logoPreview, setLogoPreview] = useState(settings.logo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    alert('Settings saved successfully!');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setLogoPreview(result);
        updateLogo(result);
        setFormData({ ...formData, logo: result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Settings</h2>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6 space-y-8">
        {/* Logo Upload */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-4">Website Logo</label>
          <div className="flex items-center gap-6">
            {logoPreview ? (
              <img src={logoPreview} alt="Logo preview" className="h-16 w-auto" />
            ) : (
              <div className="w-16 h-16 bg-black flex items-center justify-center">
                <span className="text-white font-bold text-xl">{formData.siteName.charAt(0)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-black transition-colors"
            >
              <Upload className="h-4 w-4" />
              Upload Logo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Site Name */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Site Name</label>
          <input
            type="text"
            value={formData.siteName}
            onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
          />
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Address</label>
          <textarea
            value={formData.address || ''}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            rows={2}
            className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
          />
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Social Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(formData.socialLinks).map(([key, value]) => (
              <div key={key}>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 capitalize">
                  {key}
                </label>
                <input
                  type="url"
                  value={value || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socialLinks: { ...formData.socialLinks, [key]: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
                />
              </div>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div>
          <h3 className="text-lg font-semibold mb-4">SEO Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Page Title</label>
              <input
                type="text"
                value={formData.seo.title}
                onChange={(e) =>
                  setFormData({ ...formData, seo: { ...formData.seo, title: e.target.value } })
                }
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Meta Description</label>
              <textarea
                value={formData.seo.description}
                onChange={(e) =>
                  setFormData({ ...formData, seo: { ...formData.seo, description: e.target.value } })
                }
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Keywords</label>
              <input
                type="text"
                value={formData.seo.keywords}
                onChange={(e) =>
                  setFormData({ ...formData, seo: { ...formData.seo, keywords: e.target.value } })
                }
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        <button type="submit" className="px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors">
          Save Settings
        </button>
      </form>
    </div>
  );
}

// Main Admin Component
export function Admin() {
  const navigate = useNavigate();
  const { isAdmin, login, logout } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (password: string): boolean => {
    const success = login(password);
    return success;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!isAdmin) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'portfolio', label: 'Portfolio', icon: Image },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'services':
        return <ServicesManagement />;
      case 'portfolio':
        return <PortfolioManagement />;
      case 'orders':
        return <OrdersManagement />;
      case 'settings':
        return <SettingsManagement />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-black text-white transform transition-transform duration-500 lg:relative lg:transform-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white flex items-center justify-center">
                <span className="text-black font-bold">D</span>
              </div>
              <span className="font-semibold">Admin</span>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-300 ${
                  activeTab === item.id 
                    ? 'bg-white text-black' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center gap-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-semibold">Admin Panel</h1>
        </header>

        {/* Content */}
        <div className="p-6 lg:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
