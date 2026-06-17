import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Search, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  Play, 
  Truck, 
  ShieldCheck, 
  Leaf, 
  Star, 
  Check, 
  ChevronRight, 
  Menu,
  Heart,
  Eye,
  ArrowUpRight,
  Zap,
  Package,
  Award,
  MapPin,
  CreditCard,
  Instagram,
  Twitter,
  Facebook,
  Mail,
  ChevronDown,
  Filter
} from 'lucide-react';

// ==========================================
// MOCK DATA
// ==========================================
const COLLECTIONS = [
  { 
    id: 'new-arrivals', 
    name: 'New Arrivals', 
    items: '12 Items', 
    size: 'large', 
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80',
    description: 'Fresh designs engineered for modern utility'
  },
  { 
    id: 'best-sellers', 
    name: 'Best Sellers', 
    items: '8 Items', 
    size: 'small', 
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    description: 'Customer favorites built to last'
  },
  { 
    id: 'essential-kits', 
    name: 'Essential Kits', 
    items: '6 Items', 
    size: 'small', 
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    description: 'Curated bundles for everyday carry'
  },
];

const PRODUCTS = [
  {
    id: 'p1',
    title: 'Modular Desk Organizer',
    category: 'WORKSPACE',
    price: 85,
    originalPrice: 110,
    badge: 'Limited',
    rating: 4.9,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=600&q=80',
    colors: ['#27272a', '#71717a', '#e4e4e7'],
    description: 'Precision-milled aluminum with magnetic modular compartments. Configures to your workflow.'
  },
  {
    id: 'p2',
    title: 'Minimalist Tech Backpack',
    category: 'TRAVEL',
    price: 160,
    badge: 'Hot',
    rating: 4.8,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    colors: ['#27272a', '#184e77'],
    description: 'Water-resistant Cordura shell with dedicated laptop compartment and hidden security pocket.'
  },
  {
    id: 'p3',
    title: 'Anodized Aluminum Pen',
    category: 'EVERYDAY CARRY',
    price: 45,
    rating: 5.0,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80',
    colors: ['#e4e4e7', '#71717a', '#b91c1c'],
    description: 'Machined from a single billet of 6061-T6 aluminum. Ceramic ball bearing click mechanism.'
  },
  {
    id: 'p4',
    title: 'MagSafe Charging Stand',
    category: 'POWER',
    price: 70,
    originalPrice: 90,
    badge: 'Sale',
    rating: 4.7,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80',
    colors: ['#27272a', '#e4e4e7'],
    description: 'Weighted steel base with precision-machined MagSafe mount. 15W fast charging compatible.'
  },
  {
    id: 'p5',
    title: 'Precision Cable Organizer',
    category: 'WORKSPACE',
    price: 28,
    badge: 'New',
    rating: 4.6,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
    colors: ['#27272a', '#e4e4e7', '#71717a'],
    description: 'Magnetic cable management system with adhesive steel plates. Keeps cables exactly where you need them.'
  },
  {
    id: 'p6',
    title: 'Leather Card Wallet',
    category: 'EVERYDAY CARRY',
    price: 55,
    originalPrice: 75,
    badge: 'Sale',
    rating: 4.8,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    colors: ['#8B4513', '#27272a', '#D2691E'],
    description: 'Full-grain vegetable-tanned leather. Holds 8 cards plus folded cash. RFID blocking lining.'
  },
  {
    id: 'p7',
    title: 'Portable Power Bank',
    category: 'POWER',
    price: 95,
    badge: 'Hot',
    rating: 4.9,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1609592809794-8534f7d1677b?w=600&q=80',
    colors: ['#27272a', '#e4e4e7'],
    description: '20,000mAh capacity with 100W USB-C PD output. Aircraft-grade aluminum housing.'
  },
  {
    id: 'p8',
    title: 'Travel Tech Pouch',
    category: 'TRAVEL',
    price: 42,
    rating: 4.7,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80',
    colors: ['#27272a', '#71717a', '#184e77'],
    description: 'Water-resistant ballistic nylon with elastic grid organization. Fits all your tech essentials.'
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "The structural minimalist design completely cleaned up my creative workspace. The build quality feels like it will last a literal lifetime.",
    author: "Marcus Vance",
    role: "Principal Architect",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5
  },
  {
    id: 2,
    quote: "Uncompromising engineering. No flashy logos, just high-grade raw aluminum and flawless mechanical functionality. Exactly what I wanted.",
    author: "Elena Rostova",
    role: "Senior iOS Developer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5
  },
  {
    id: 3,
    quote: "I've replaced every cheap plastic accessory in my bag with Axiom pieces. The difference in daily satisfaction is remarkable.",
    author: "James Chen",
    role: "Product Designer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5
  }
];

const CATEGORIES = ['ALL', 'WORKSPACE', 'TRAVEL', 'EVERYDAY CARRY', 'POWER'];

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Navigation State
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // E-Commerce Functional State
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [selectedColor, setSelectedColor] = useState({});

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Scroll state
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Computed Cart Values
  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  // Toast helper
  const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handler Functions
  const addToCart = (product, color) => {
    const colorToUse = color || product.colors[0];
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.id === product.id && item.selectedColor === colorToUse);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prevCart, { ...product, quantity: 1, selectedColor: colorToUse }];
    });
    setIsCartOpen(true);
    triggerToast(`${product.title} added to bag`);
  };

  const updateQuantity = (id, color, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id && item.selectedColor === color) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id, color) => {
    setCart(prevCart => prevCart.filter(item => !(item.id === id && item.selectedColor === color)));
    triggerToast('Item removed from bag');
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        triggerToast('Removed from wishlist');
        return prev.filter(id => id !== productId);
      }
      triggerToast('Added to wishlist');
      return [...prev, productId];
    });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      triggerToast('Welcome to the Axiom community');
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  // Filter products based on search and category selection
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'ALL' || product.category === selectedCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Scroll to section helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white antialiased">

      {/* TOAST NOTIFICATION */}
      <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[60] transition-all duration-500 ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="bg-zinc-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 text-sm font-medium tracking-wide">
          <Check size={16} className="text-emerald-400" />
          {toastMessage}
        </div>
      </div>

      {/* 1. ANNOUNCEMENT BAR */}
      {showAnnouncement && (
        <div className="bg-zinc-900 text-white text-xs tracking-widest uppercase font-semibold py-3 px-4 relative flex items-center justify-center transition-all duration-300">
          <span className="text-center pr-8">Complimentary Express Shipping on Orders Over $150</span>
          <button 
            onClick={() => setShowAnnouncement(false)} 
            className="absolute right-4 p-1 text-zinc-400 hover:text-white transition-colors"
            aria-label="Close announcement"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* 2. NAVIGATION BAR */}
      <nav className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-300 ${scrolled ? 'bg-white/90 border-zinc-200/80 shadow-sm' : 'bg-white/80 border-zinc-200/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

          {/* Brand Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="lg:hidden p-2 mr-2 text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <Menu size={20} />
            </button>
            <a href="#" className="text-xl tracking-[0.25em] font-bold text-zinc-900 uppercase">
              Axiom<span className="text-zinc-400 font-normal">.</span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8 text-xs font-semibold tracking-widest uppercase text-zinc-500">
            <button onClick={() => scrollToSection('products')} className="hover:text-zinc-900 transition-colors cursor-pointer">Shop All</button>
            <button onClick={() => scrollToSection('collections')} className="hover:text-zinc-900 transition-colors cursor-pointer">Collections</button>
            <button onClick={() => scrollToSection('products')} className="hover:text-zinc-900 transition-colors cursor-pointer">Products</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-zinc-900 transition-colors cursor-pointer">Editorial</button>
          </div>

          {/* Functional Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-sm relative">
            <input 
              type="text" 
              placeholder="Search utility catalog..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-100/80 text-zinc-800 text-xs tracking-wide pl-10 pr-4 py-2.5 rounded border border-transparent focus:outline-none focus:bg-white focus:border-zinc-300 transition-all placeholder:text-zinc-400"
            />
            <Search size={14} className="absolute left-3.5 text-zinc-400" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 text-zinc-400 hover:text-zinc-600 transition-colors">
                <X size={12} />
              </button>
            )}
          </div>

          {/* Bag Trigger Target */}
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setIsCartOpen(true)} 
              className="relative p-3 text-zinc-900 hover:bg-stone-100 rounded-full transition-all duration-300 active:scale-95"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag size={20} strokeWidth={2} />
              {cartItemCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-zinc-950 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white scale-100 animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-zinc-200 px-4 py-4 space-y-3 flex flex-col uppercase tracking-wider text-xs font-semibold text-zinc-600">
            <div className="relative mb-2">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-100 text-zinc-800 text-xs tracking-wide pl-10 pr-4 py-2.5 rounded border border-transparent focus:outline-none focus:bg-white focus:border-zinc-300 transition-all"
              />
              <Search size={14} className="absolute left-3.5 top-3 text-zinc-400" />
            </div>
            <button onClick={() => scrollToSection('products')} className="text-left py-2 hover:text-zinc-900 transition-colors">Shop All</button>
            <button onClick={() => scrollToSection('collections')} className="text-left py-2 hover:text-zinc-900 transition-colors">Collections</button>
            <button onClick={() => scrollToSection('products')} className="text-left py-2 hover:text-zinc-900 transition-colors">Products</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-left py-2 hover:text-zinc-900 transition-colors">Editorial</button>
          </div>
        )}
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 min-h-[85vh]">
            {/* Left Content */}
            <div className="flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-16 lg:py-0 order-2 lg:order-1">
              <div className="space-y-8 max-w-xl">
                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase">
                  <Zap size={12} />
                  Engineered for Daily Utility
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
                  Tools that
                  <span className="block text-zinc-400">outlast trends.</span>
                </h1>

                <p className="text-zinc-500 text-base sm:text-lg leading-relaxed max-w-md">
                  Sustainably sourced materials, precision engineering, and an uncompromising commitment to functional minimalism. Built for those who demand more from less.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => scrollToSection('products')}
                    className="group bg-zinc-900 text-white px-8 py-4 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                  >
                    Shop the Collection
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="group border border-zinc-300 text-zinc-700 px-8 py-4 rounded text-xs font-semibold tracking-widest uppercase hover:border-zinc-400 hover:bg-zinc-50 transition-all duration-300 flex items-center gap-2">
                    <Play size={14} className="fill-zinc-700" />
                    Watch Film
                  </button>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex -space-x-2">
                    {TESTIMONIALS.map((t) => (
                      <img key={t.id} src={t.avatar} alt={t.author} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                    ))}
                  </div>
                  <div className="text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">2,400+</span> professionals trust Axiom
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative order-1 lg:order-2 bg-zinc-100">
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80" 
                alt="Minimalist workspace setup"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden" />

              {/* Floating Stats Card */}
              <div className="absolute bottom-8 left-8 right-8 lg:right-auto lg:w-72 bg-white/95 backdrop-blur-sm rounded-lg p-5 shadow-xl border border-zinc-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold tracking-widest uppercase text-zinc-400">Featured</span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-semibold">4.9</span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-zinc-900 mb-1">Modular Desk Organizer</p>
                <p className="text-xs text-zinc-500 mb-3">Precision-milled aluminum workspace system</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">$85</span>
                  <button 
                    onClick={() => addToCart(PRODUCTS[0])}
                    className="bg-zinc-900 text-white px-4 py-2 rounded text-xs font-semibold tracking-wider uppercase hover:bg-zinc-800 transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VALUE PROPOSITIONS */}
      <section className="bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4 group">
              <div className="p-3 bg-stone-50 rounded-lg group-hover:bg-stone-100 transition-colors">
                <Truck size={20} className="text-zinc-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 mb-1">Free Shipping</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">Complimentary express delivery on orders over $150 worldwide</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="p-3 bg-stone-50 rounded-lg group-hover:bg-stone-100 transition-colors">
                <ShieldCheck size={20} className="text-zinc-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 mb-1">Lifetime Warranty</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">Every product backed by our unconditional lifetime guarantee</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="p-3 bg-stone-50 rounded-lg group-hover:bg-stone-100 transition-colors">
                <Leaf size={20} className="text-zinc-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 mb-1">Carbon Neutral</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">100% carbon offset shipping and sustainable packaging</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="p-3 bg-stone-50 rounded-lg group-hover:bg-stone-100 transition-colors">
                <Award size={20} className="text-zinc-700" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 mb-1">Premium Materials</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">Aerospace-grade aluminum and full-grain leather only</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CURATED COLLECTIONS */}
      <section id="collections" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-2">Curated Selections</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">Collections</h2>
            </div>
            <button className="hidden sm:flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-zinc-500 hover:text-zinc-900 transition-colors">
              View All <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Large Collection Card */}
            <div className="md:row-span-2 group cursor-pointer">
              <div className="relative h-full min-h-[400px] md:min-h-[600px] rounded-xl overflow-hidden bg-zinc-100">
                <img 
                  src={COLLECTIONS[0].image} 
                  alt={COLLECTIONS[0].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-2 block">{COLLECTIONS[0].items}</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{COLLECTIONS[0].name}</h3>
                  <p className="text-sm text-white/80 mb-4 max-w-xs">{COLLECTIONS[0].description}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-white border border-white/30 px-4 py-2 rounded hover:bg-white hover:text-zinc-900 transition-all duration-300">
                    Explore <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </div>

            {/* Small Collection Cards */}
            {COLLECTIONS.slice(1).map((collection) => (
              <div key={collection.id} className="group cursor-pointer">
                <div className="relative h-[280px] rounded-xl overflow-hidden bg-zinc-100">
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-xs font-semibold tracking-widest uppercase text-white/70 mb-1 block">{collection.items}</span>
                    <h3 className="text-xl font-bold text-white mb-1">{collection.name}</h3>
                    <p className="text-sm text-white/80">{collection.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PRODUCTS */}
      <section id="products" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-2">Precision Engineered</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">Featured Products</h2>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Filter size={14} className="text-zinc-400 mr-1 flex-shrink-0" />
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-zinc-900 text-white' 
                      : 'bg-stone-100 text-zinc-500 hover:bg-stone-200 hover:text-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group bg-white rounded-xl border border-zinc-100 overflow-hidden hover:shadow-xl hover:shadow-zinc-200/50 hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Image Container */}
                  <div className="relative aspect-square bg-zinc-50 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    {product.badge && (
                      <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                        product.badge === 'Sale' ? 'bg-red-500 text-white' :
                        product.badge === 'Hot' ? 'bg-amber-500 text-white' :
                        product.badge === 'Limited' ? 'bg-zinc-900 text-white' :
                        'bg-emerald-500 text-white'
                      }`}>
                        {product.badge}
                      </span>
                    )}

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                          wishlist.includes(product.id) 
                            ? 'bg-red-500 text-white' 
                            : 'bg-white/90 text-zinc-600 hover:bg-white'
                        }`}
                      >
                        <Heart size={14} className={wishlist.includes(product.id) ? 'fill-white' : ''} />
                      </button>
                      <button 
                        onClick={() => setQuickViewProduct(product)}
                        className="p-2 rounded-full bg-white/90 text-zinc-600 hover:bg-white backdrop-blur-sm transition-all duration-300"
                      >
                        <Eye size={14} />
                      </button>
                    </div>

                    {/* Add to Cart Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <button 
                        onClick={() => addToCart(product, selectedColor[product.id] || product.colors[0])}
                        className="w-full bg-zinc-900 text-white py-3 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={14} />
                        Add to Bag
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400 mb-1">{product.category}</p>
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2 group-hover:text-zinc-600 transition-colors">{product.title}</h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={10} 
                            className={`${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-zinc-400">({product.reviews})</span>
                    </div>

                    {/* Price & Colors */}
                    <div className="flex items-end justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-zinc-900">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-zinc-400 line-through">${product.originalPrice}</span>
                        )}
                      </div>

                      {/* Color Swatches */}
                      <div className="flex gap-1.5">
                        {product.colors.map((color, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedColor(prev => ({ ...prev, [product.id]: color }))}
                            className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                              (selectedColor[product.id] || product.colors[0]) === color 
                                ? 'border-zinc-900 scale-110' 
                                : 'border-zinc-200 hover:border-zinc-400'
                            }`}
                            style={{ backgroundColor: color }}
                            aria-label={`Select color ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Search size={40} className="mx-auto text-zinc-300 mb-4" />
              <p className="text-zinc-500 text-sm">No products found matching your criteria.</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('ALL');}}
                className="mt-4 text-xs font-semibold tracking-widest uppercase text-zinc-900 underline hover:no-underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="testimonials" className="bg-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-2">Editorial</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">What Professionals Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-zinc-800/50 rounded-xl p-8 border border-zinc-700/50 hover:border-zinc-600 transition-colors duration-300">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <blockquote className="text-zinc-300 text-sm leading-relaxed mb-8">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-zinc-600"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{testimonial.author}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail size={32} className="mx-auto text-emerald-600 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-4">Join the Inner Circle</h2>
          <p className="text-zinc-600 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Early access to new releases, exclusive member pricing, and curated stories about the engineering behind our products. No noise, just signal.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <input 
                type="email" 
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-white text-zinc-800 text-sm tracking-wide pl-4 pr-4 py-3.5 rounded border border-emerald-200 focus:outline-none focus:border-emerald-400 transition-all placeholder:text-zinc-400"
                required
              />
            </div>
            <button 
              type="submit"
              className="bg-zinc-900 text-white px-8 py-3.5 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              {newsletterSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>

          {newsletterSubscribed && (
            <p className="mt-4 text-sm text-emerald-700 flex items-center justify-center gap-2">
              <Check size={14} />
              Welcome to the Axiom community. Check your inbox.
            </p>
          )}

          <p className="mt-4 text-xs text-zinc-400">Unsubscribe anytime. We respect your inbox.</p>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-white border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="#" className="text-xl tracking-[0.25em] font-bold text-zinc-900 uppercase">
                Axiom<span className="text-zinc-400 font-normal">.</span>
              </a>
              <p className="mt-4 text-sm text-zinc-500 leading-relaxed max-w-xs">
                Engineered for daily utility. Precision tools for modern professionals who demand lasting quality.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="p-2 bg-stone-100 rounded-full text-zinc-600 hover:bg-zinc-900 hover:text-white transition-all duration-300">
                  <Instagram size={16} />
                </a>
                <a href="#" className="p-2 bg-stone-100 rounded-full text-zinc-600 hover:bg-zinc-900 hover:text-white transition-all duration-300">
                  <Twitter size={16} />
                </a>
                <a href="#" className="p-2 bg-stone-100 rounded-full text-zinc-600 hover:bg-zinc-900 hover:text-white transition-all duration-300">
                  <Facebook size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-900 mb-4">Shop</h4>
              <ul className="space-y-3">
                {['All Products', 'New Arrivals', 'Best Sellers', 'Workspace', 'Travel', 'Everyday Carry'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-900 mb-4">Company</h4>
              <ul className="space-y-3">
                {['Our Story', 'Sustainability', 'Materials', 'Careers', 'Press'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-900 mb-4">Support</h4>
              <ul className="space-y-3">
                {['Contact Us', 'Shipping Info', 'Returns', 'Warranty', 'FAQ'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-400">© 2026 Axiom. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-xs text-zinc-400">
                <CreditCard size={14} />
                <span>Secure Checkout</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-zinc-400">
                <MapPin size={14} />
                <span>Worldwide Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ==========================================
          CART DRAWER (Slide-over)
          ========================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-100">
              <div>
                <h2 className="text-lg font-bold text-zinc-900">Your Bag</h2>
                <p className="text-xs text-zinc-500 mt-1">{cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <X size={20} className="text-zinc-600" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-zinc-200 mb-4" />
                  <p className="text-sm font-semibold text-zinc-900 mb-1">Your bag is empty</p>
                  <p className="text-xs text-zinc-500 mb-6">Add some precision-engineered tools to get started.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-zinc-900 text-white px-6 py-3 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${item.selectedColor}`} className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg bg-zinc-100 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-900 truncate">{item.title}</h3>
                            <p className="text-xs text-zinc-500">{item.category}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedColor)}
                            className="p-1 text-zinc-400 hover:text-red-500 transition-colors flex-shrink-0"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                          <div 
                            className="w-3 h-3 rounded-full border border-zinc-200"
                            style={{ backgroundColor: item.selectedColor }}
                          />
                          <span className="text-xs text-zinc-400">Color</span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 bg-stone-100 rounded-lg px-2 py-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedColor, -1)}
                              className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedColor, 1)}
                              className="p-1 text-zinc-600 hover:text-zinc-900 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-bold">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-zinc-100 p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Subtotal</span>
                    <span className="font-semibold">${cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Shipping</span>
                    <span className="text-emerald-600 font-medium">
                      {cartSubtotal >= 150 ? 'Free' : 'Calculated at checkout'}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-zinc-100">
                    <span>Total</span>
                    <span>${cartSubtotal}</span>
                  </div>
                </div>

                <button className="w-full bg-zinc-900 text-white py-4 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]">
                  Proceed to Checkout
                </button>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-zinc-500 py-2 text-xs font-semibold tracking-widest uppercase hover:text-zinc-900 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================
          QUICK VIEW MODAL
          ========================================== */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
          />
          <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-stone-100 transition-colors z-10"
            >
              <X size={18} className="text-zinc-600" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="aspect-square bg-zinc-100">
                <img 
                  src={quickViewProduct.image} 
                  alt={quickViewProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 flex flex-col">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400 mb-2">{quickViewProduct.category}</p>
                <h2 className="text-2xl font-bold text-zinc-900 mb-2">{quickViewProduct.title}</h2>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        className={`${i < Math.floor(quickViewProduct.rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-200'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-zinc-500">{quickViewProduct.rating} ({quickViewProduct.reviews} reviews)</span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-zinc-900">${quickViewProduct.price}</span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-lg text-zinc-400 line-through">${quickViewProduct.originalPrice}</span>
                  )}
                  {quickViewProduct.badge === 'Sale' && (
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">
                      Save ${quickViewProduct.originalPrice - quickViewProduct.price}
                    </span>
                  )}
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed mb-6">{quickViewProduct.description}</p>

                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-3">Select Color</p>
                  <div className="flex gap-3">
                    {quickViewProduct.colors.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedColor(prev => ({ ...prev, [quickViewProduct.id]: color }))}
                        className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                          (selectedColor[quickViewProduct.id] || quickViewProduct.colors[0]) === color 
                            ? 'border-zinc-900 scale-110 shadow-lg' 
                            : 'border-zinc-200 hover:border-zinc-400'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-auto space-y-3">
                  <button 
                    onClick={() => {
                      addToCart(quickViewProduct, selectedColor[quickViewProduct.id] || quickViewProduct.colors[0]);
                      setQuickViewProduct(null);
                    }}
                    className="w-full bg-zinc-900 text-white py-4 rounded text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={16} />
                    Add to Bag — ${quickViewProduct.price}
                  </button>
                  <button 
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`w-full py-3 rounded text-xs font-semibold tracking-widest uppercase border transition-all duration-300 flex items-center justify-center gap-2 ${
                      wishlist.includes(quickViewProduct.id)
                        ? 'border-red-200 bg-red-50 text-red-600'
                        : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                    }`}
                  >
                    <Heart size={14} className={wishlist.includes(quickViewProduct.id) ? 'fill-red-500' : ''} />
                    {wishlist.includes(quickViewProduct.id) ? 'Saved to Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
