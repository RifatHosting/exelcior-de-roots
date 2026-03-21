import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Service, PortfolioItem, Order, ChatMessage, SiteSettings, Testimonial, FAQItem } from '@/types';
import { defaultSettings, services as defaultServices, portfolioItems as defaultPortfolio, testimonials as defaultTestimonials, faqItems as defaultFAQs } from '@/data/siteData';

interface AppContextType {
  // Settings
  settings: SiteSettings;
  updateSettings: (settings: Partial<SiteSettings>) => void;
  updateLogo: (logoUrl: string) => void;
  
  // Services
  services: Service[];
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;
  
  // Portfolio
  portfolio: PortfolioItem[];
  addPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
  updatePortfolioItem: (id: string, item: Partial<PortfolioItem>) => void;
  deletePortfolioItem: (id: string) => void;
  
  // Testimonials
  testimonials: Testimonial[];
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, testimonial: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  
  // FAQs
  faqs: FAQItem[];
  addFAQ: (faq: Omit<FAQItem, 'id'>) => void;
  updateFAQ: (id: string, faq: Partial<FAQItem>) => void;
  deleteFAQ: (id: string) => void;
  
  // Orders
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
  
  // Chat
  messages: ChatMessage[];
  sendMessage: (orderId: string, sender: 'admin' | 'customer', message: string) => void;
  markMessagesAsRead: (orderId: string, sender: 'admin' | 'customer') => void;
  getMessagesByOrderId: (orderId: string) => ChatMessage[];
  
  // Auth
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ADMIN_PASSWORD = 'admin123'; // In production, use proper authentication

export function AppProvider({ children }: { children: ReactNode }) {
  // Settings State
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('rifatfuture_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  // Services State
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('rifatfuture_services');
    return saved ? JSON.parse(saved) : defaultServices;
  });

  // Portfolio State
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('rifatfuture_portfolio');
    return saved ? JSON.parse(saved) : defaultPortfolio;
  });

  // Testimonials State
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('rifatfuture_testimonials');
    return saved ? JSON.parse(saved) : defaultTestimonials;
  });

  // FAQs State
  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('rifatfuture_faqs');
    return saved ? JSON.parse(saved) : defaultFAQs;
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('rifatfuture_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Messages State
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('rifatfuture_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // Auth State
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('rifatfuture_admin') === 'true';
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('rifatfuture_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('rifatfuture_messages', JSON.stringify(messages));
  }, [messages]);

  // Settings Actions
  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateLogo = (logoUrl: string) => {
    setSettings(prev => ({ ...prev, logo: logoUrl }));
  };

  // Service Actions
  const addService = (service: Omit<Service, 'id'>) => {
    const newService = { ...service, id: Date.now().toString() };
    setServices(prev => [...prev, newService]);
  };

  const updateService = (id: string, service: Partial<Service>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...service } : s));
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  // Portfolio Actions
  const addPortfolioItem = (item: Omit<PortfolioItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setPortfolio(prev => [...prev, newItem]);
  };

  const updatePortfolioItem = (id: string, item: Partial<PortfolioItem>) => {
    setPortfolio(prev => prev.map(p => p.id === id ? { ...p, ...item } : p));
  };

  const deletePortfolioItem = (id: string) => {
    setPortfolio(prev => prev.filter(p => p.id !== id));
  };

  // Testimonial Actions
  const addTestimonial = (testimonial: Omit<Testimonial, 'id'>) => {
    const newTestimonial = { ...testimonial, id: Date.now().toString() };
    setTestimonials(prev => [...prev, newTestimonial]);
  };

  const updateTestimonial = (id: string, testimonial: Partial<Testimonial>) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, ...testimonial } : t));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  // FAQ Actions
  const addFAQ = (faq: Omit<FAQItem, 'id'>) => {
    const newFAQ = { ...faq, id: Date.now().toString() };
    setFaqs(prev => [...prev, newFAQ]);
  };

  const updateFAQ = (id: string, faq: Partial<FAQItem>) => {
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, ...faq } : f));
  };

  const deleteFAQ = (id: string) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
  };

  // Order Actions
  const addOrder = (order: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
    setMessages(prev => prev.filter(m => m.orderId !== id));
  };

  // Chat Actions
  const sendMessage = (orderId: string, sender: 'admin' | 'customer', message: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      orderId,
      sender,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const markMessagesAsRead = (orderId: string, sender: 'admin' | 'customer') => {
    setMessages(prev => prev.map(m => 
      m.orderId === orderId && m.sender === sender ? { ...m, read: true } : m
    ));
  };

  const getMessagesByOrderId = (orderId: string) => {
    return messages.filter(m => m.orderId === orderId).sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  };

  // Auth Actions
  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem('rifatfuture_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('rifatfuture_admin');
  };

  return (
    <AppContext.Provider value={{
      settings,
      updateSettings,
      updateLogo,
      services,
      addService,
      updateService,
      deleteService,
      portfolio,
      addPortfolioItem,
      updatePortfolioItem,
      deletePortfolioItem,
      testimonials,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      faqs,
      addFAQ,
      updateFAQ,
      deleteFAQ,
      orders,
      addOrder,
      updateOrderStatus,
      deleteOrder,
      messages,
      sendMessage,
      markMessagesAsRead,
      getMessagesByOrderId,
      isAdmin,
      login,
      logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
