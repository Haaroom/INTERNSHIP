import React, { useState, useEffect } from 'react';
import {
  ShoppingBag, X, Check, ArrowRight, Shield, Truck, Leaf, Star,
  Menu, Search, Plus, Minus, Instagram, Twitter, Facebook
} from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Field Backpack 24L', category: 'Gear', price: 128, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80' },
  { id: 2, name: 'Waxed Canvas Wallet', category: 'Accessories', price: 64, img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80' },
  { id: 3, name: 'Daily Field Jacket', category: 'Apparel', price: 248, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80' },
  { id: 4, name: 'Heritage Chronograph', category: 'Accessories', price: 320, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80' },
  { id: 5, name: 'Trail Runner Mk II', category: 'Apparel', price: 156, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80' },
  { id: 6, name: 'Stoneware Mug Set', category: 'Home', price: 42, img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80' },
  { id: 7, name: 'Linen Bound Notebook', category: 'Accessories', price: 28, img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&q=80' },
  { id: 8, name: 'Brass Desk Lamp', category: 'Home', price: 184, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80' },
];

const CATEGORIES = [
  { name: 'Apparel', count: 48, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
  { name: 'Gear', count: 32, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80' },
  { name: 'Accessories', count: 64, img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80' },
  { name: 'Home', count: 27, img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80' },
];

const USPS = [
  { icon: Shield, title: 'Lifetime Warranty', text: 'Every piece, guaranteed forever.' },
  { icon: Truck, title: 'Free Shipping', text: 'Carbon-neutral, on orders over $75.' },
  { icon: Leaf, title: 'Sustainable', text: 'Ethically sourced, built to last.' },
  { icon: Star, title: '4.9 / 5 Rating', text: 'Loved by 12,000+ customers.' },
];

const REVIEWS = [
  { name: 'Amelia R.', role: 'Architect', rating: 5, text: 'The craftsmanship is unreal. My Field Jacket has been through three winters and still looks brand new. Worth every penny.' },
  { name: 'Marcus T.', role: 'Photographer', rating: 5, text: "I travel constantly and the backpack handles everything. The pockets are thoughtfully designed — you can tell someone actually uses this." },
  { name: 'Sofia L.', role: 'Writer', rating: 5, text: "Finally, a brand that values substance over hype. The notebook is the only one I've stuck with for over a year." },
];

export default function FormaHome() {
  const [announcement, setAnnouncement] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) { setEmailError('Please enter a valid email address.'); return; }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const categories = ['All', 'Apparel', 'Gear', 'Accessories', 'Home'];
  const filteredProducts = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-zinc-900 antialiased selection:bg-zinc-900 selection:text-slate-50">
      {/* Announcement */}
      {announcement && (
        <div className="bg-zinc-900 text-slate-50 text-sm animate-[slideDown_0.3s_ease-out]">
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2 relative">
            <Truck className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Free carbon-neutral shipping on orders over $75 — Arrives in 2–4 days</span>
            <span className="sm:hidden">Free shipping over $75</span>
            <button
              onClick={() => setAnnouncement(false)}
              className="absolute right-4 p-1 hover:bg-white/10 rounded-full transition"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-slate-50/80 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.05)]' : 'bg-slate-50/60 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#" className="text-xl font-semibold tracking-tight">
              FORMA<span className="text-emerald-600">.</span>
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm text-zinc-600">
              <a href="#shop" className="hover:text-zinc-900 transition">Shop</a>
              <a href="#categories" className="hover:text-zinc-900 transition">Categories</a>
              <a href="#story" className="hover:text-zinc-900 transition">Our Story</a>
              <a href="#reviews" className="hover:text-zinc-900 transition">Reviews</a>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex p-2.5 hover:bg-zinc-100 rounded-full transition" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 hover:bg-zinc-100 rounded-full transition"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center animate-[pop_0.25s_ease-out]">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2.5 hover:bg-zinc-100 rounded-full transition"
              aria-label="Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="md:hidden border-t border-zinc-200 bg-slate-50">
            <div className="px-4 py-4 flex flex-col gap-3 text-sm">
              <a href="#shop" onClick={() => setMobileMenu(false)} className="py-1">Shop</a>
              <a href="#categories" onClick={() => setMobileMenu(false)} className="py-1">Categories</a>
              <a href="#story" onClick={() => setMobileMenu(false)} className="py-1">Our Story</a>
              <a href="#reviews" onClick={() => setMobileMenu(false)} className="py-1">Reviews</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-12 md:pt-20 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-600 font-semibold">
              <span className="w-6 h-px bg-emerald-600"></span>
              New Season · FW26
            </span>
            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02]">
              Engineered for <em className="italic font-serif font-normal">daily</em> utility.
            </h1>
            <p className="mt-6 text-lg text-zinc-500 max-w-md leading-relaxed">
              Considered goods built to last a lifetime. Minimal forms, honest materials, and a quiet confidence in every stitch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="bg-zinc-900 text-slate-50 px-6 py-3.5 rounded-full hover:bg-zinc-700 transition-all hover:gap-3 inline-flex items-center gap-2 text-sm font-medium">
                Shop Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button className="border border-zinc-300 px-6 py-3.5 rounded-full hover:bg-white transition text-sm font-medium">
                Our Story
              </button>
            </div>
            <div className="mt-12 flex gap-8 border-t border-zinc-200 pt-8">
              <div>
                <div className="text-2xl font-semibold tracking-tight">12k+</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Customers</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight flex items-center gap-1">4.9 <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" /></div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Avg Rating</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight">∞</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Warranty</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[480px] md:h-[560px] lg:h-[620px]">
            <div className="absolute top-0 right-0 w-[78%] h-[88%] rounded-3xl overflow-hidden bg-zinc-200 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=1200&q=80"
                alt="Hero product"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[58%] h-[48%] rounded-3xl overflow-hidden bg-zinc-200 shadow-2xl ring-8 ring-slate-50">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
                alt="Featured"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-8 left-4 md:left-8 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 animate-[float_3s_ease-in-out_infinite]">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-xs text-zinc-500">Lifetime warranty</div>
                <div className="text-sm font-semibold">Included free</div>
              </div>
            </div>
            <div className="hidden md:flex absolute bottom-10 right-6 bg-zinc-900 text-slate-50 rounded-2xl p-4 shadow-xl items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 to-rose-400 ring-2 ring-zinc-900"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-300 to-sky-400 ring-2 ring-zinc-900"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-400 ring-2 ring-zinc-900"></div>
              </div>
              <div>
                <div className="text-xs opacity-70">This week</div>
                <div className="text-sm font-semibold">+342 orders</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Grid */}
      <section className="border-y border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {USPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-zinc-900" />
              </div>
              <div>
                <div className="font-semibold text-sm">{title}</div>
                <div className="text-sm text-zinc-500 mt-0.5">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section id="categories" className="max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-emerald-600 font-semibold">Shop by category</div>
            <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">Built for every ritual.</h2>
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all text-zinc-600 hover:text-zinc-900">
            View all categories <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map(c => (
            <a
              key={c.name}
              href="#"
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer bg-zinc-200"
            >
              <img
                src={c.img}
                alt={c.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xl font-semibold tracking-tight">{c.name}</div>
                <div className="text-sm opacity-80 mt-0.5">{c.count} items</div>
              </div>
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300">
                <ArrowRight className="w-4 h-4 text-zinc-900" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section id="shop" className="max-w-7xl mx-auto px-4 pb-20 md:pb-28">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-emerald-600 font-semibold">The collection</div>
            <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">Bestsellers this season.</h2>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 mb-8 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-zinc-900 text-slate-50'
                  : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
          {filteredProducts.map(p => (
            <div key={p.id} className="group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-100">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                />
                <button
                  onClick={() => addToCart(p)}
                  className="absolute bottom-3 left-3 right-3 bg-zinc-900 text-slate-50 py-3 rounded-full text-sm font-medium translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-zinc-700 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full text-emerald-700">
                  New
                </div>
              </div>
              <div className="mt-4 flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500">{p.category}</div>
                  <div className="font-medium text-sm truncate">{p.name}</div>
                </div>
                <div className="font-semibold text-sm">${p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-white border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-[0.2em] text-emerald-600 font-semibold">Loved by thousands</div>
            <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">What our customers say.</h2>
            <div className="mt-4 flex items-center justify-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              <span className="ml-2 text-sm text-zinc-600 font-medium">4.9 from 3,240 reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map(r => (
              <div key={r.name} className="bg-slate-50 rounded-3xl p-7 hover:shadow-lg transition duration-300">
                <div className="flex gap-0.5 text-emerald-600 mb-4">
                  {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-zinc-700 leading-relaxed">"{r.text}"</p>
                <div className="mt-6 pt-6 border-t border-zinc-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-300 to-zinc-500 flex items-center justify-center text-white font-semibold text-sm">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{r.name}</div>
                    <div className="text-xs text-zinc-500">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="story" className="bg-zinc-900 text-slate-50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                Join the <em className="italic font-serif font-normal">forma</em> circle.
              </h3>
              <p className="mt-4 text-zinc-400 max-w-md">
                Early access to new drops, thoughtful field notes, and 10% off your first order. No spam, ever.
              </p>
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEmailError(''); }}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-slate-50 text-zinc-900 px-6 rounded-full hover:bg-white transition text-sm font-medium flex items-center justify-center gap-2"
                >
                  {subscribed ? <><Check className="w-4 h-4 text-emerald-600" /> Subscribed</> : 'Subscribe'}
                </button>
              </form>
              <div className="h-5 mt-2">
                {emailError && <p className="text-rose-400 text-xs">{emailError}</p>}
                {subscribed && !emailError && (
                  <p className="text-emerald-400 text-xs flex items-center gap-1">
                    <Check className="w-3 h-3" /> Welcome to the circle. Check your inbox.
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <div className="font-semibold mb-4">Shop</div>
                <ul className="space-y-2.5 text-zinc-400">
                  <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
                  <li><a href="#" className="hover:text-white transition">Bestsellers</a></li>
                  <li><a href="#" className="hover:text-white transition">Apparel</a></li>
                  <li><a href="#" className="hover:text-white transition">Gear</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold mb-4">Company</div>
                <ul className="space-y-2.5 text-zinc-400">
                  <li><a href="#" className="hover:text-white transition">Our Story</a></li>
                  <li><a href="#" className="hover:text-white transition">Sustainability</a></li>
                  <li><a href="#" className="hover:text-white transition">Journal</a></li>
                  <li><a href="#" className="hover:text-white transition">Careers</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold mb-4">Support</div>
                <ul className="space-y-2.5 text-zinc-400">
                  <li><a href="#" className="hover:text-white transition">Contact</a></li>
                  <li><a href="#" className="hover:text-white transition">Shipping</a></li>
                  <li><a href="#" className="hover:text-white transition">Returns</a></li>
                  <li><a href="#" className="hover:text-white transition">Warranty</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
            <div>© 2026 Forma Goods Co. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          onClick={() => setCartOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-slate-50 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <h3 className="font-semibold">Your Cart</h3>
              <span className="text-xs text-zinc-500">({cartCount})</span>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 hover:bg-zinc-100 rounded-full transition"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <ShoppingBag className="w-6 h-6 text-zinc-400" />
                </div>
                <div className="font-semibold">Your cart is empty</div>
                <p className="text-sm text-zinc-500 mt-1 max-w-xs">Add a few considered pieces and we'll hold them here for you.</p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-6 bg-zinc-900 text-slate-50 px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-700 transition"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 animate-[fadeIn_0.3s_ease-out]">
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs text-zinc-500">{item.category}</div>
                          <div className="font-medium text-sm truncate">{item.name}</div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-zinc-400 hover:text-zinc-900 transition p-1 -mr-1"
                          aria-label="Remove"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-zinc-200 rounded-full bg-white">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center hover:text-emerald-600 transition"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-sm font-medium">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center hover:text-emerald-600 transition"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="font-semibold text-sm">${(item.price * item.qty).toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-zinc-200 px-6 py-5 space-y-4 bg-white">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-500">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">
                  {subtotal >= 75 ? 'Free' : '$8.00'}
                </span>
              </div>
              <button className="w-full bg-zinc-900 text-slate-50 py-3.5 rounded-full font-medium hover:bg-zinc-700 transition flex items-center justify-center gap-2">
                Checkout <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-zinc-500">Taxes calculated at checkout</p>
            </div>
          )}
        </aside>
      </div>

      <style>{`
        @keyframes slideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }
        @keyframes pop { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}