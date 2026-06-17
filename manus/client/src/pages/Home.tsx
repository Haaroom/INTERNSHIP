import { useState } from 'react';
import { ShoppingBag, X, ChevronRight, Star, Leaf, Truck, Award, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Premium E-Commerce Homepage
 * Design: Engineered Minimalism - Swiss Design meets Contemporary Tech
 * Color Palette: Pure white, deep onyx, emerald green accents
 * Typography: Bold clean sans-serif headings, highly legible body text
 */

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  colors?: string[];
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Titanium Water Bottle',
    category: 'Hydration',
    price: 89,
    originalPrice: 120,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/hero-product-showcase-Df6iQQyXbLQ3ij4yaU8SQd.webp',
    badge: 'Limited',
    colors: ['Silver', 'Black', 'Gold']
  },
  {
    id: '2',
    title: 'Ceramic Serving Set',
    category: 'Tableware',
    price: 145,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp',
    colors: ['White', 'Cream']
  },
  {
    id: '3',
    title: 'Minimal Leather Wallet',
    category: 'Accessories',
    price: 65,
    originalPrice: 85,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/collection-new-arrivals-Dfo7e9iipMnMamp2gdT6ff.webp',
    badge: 'New',
    colors: ['Brown', 'Black', 'Tan']
  },
  {
    id: '4',
    title: 'Stainless Steel Utensil Set',
    category: 'Dining',
    price: 95,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp',
    colors: ['Silver']
  },
  {
    id: '5',
    title: 'Linen Napkin Collection',
    category: 'Textiles',
    price: 45,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp',
    colors: ['Natural', 'Charcoal', 'Sage']
  },
  {
    id: '6',
    title: 'Wooden Cutting Board',
    category: 'Kitchen',
    price: 78,
    originalPrice: 98,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp',
    badge: 'Best Seller',
    colors: ['Walnut', 'Oak']
  }
];

const TESTIMONIALS = [
  {
    id: '1',
    author: 'Sarah Chen',
    role: 'Product Designer',
    rating: 5,
    text: 'The attention to detail is unmatched. Every product feels like it was engineered specifically for daily use.',
    verified: true
  },
  {
    id: '2',
    author: 'Marcus Johnson',
    role: 'Architect',
    rating: 5,
    text: 'Built to last. I purchased the water bottle 3 years ago and it still looks pristine. Exceptional quality.',
    verified: true
  },
  {
    id: '3',
    author: 'Elena Rodriguez',
    role: 'Creative Director',
    rating: 5,
    text: 'Minimal aesthetic, maximum functionality. This is exactly what I was looking for.',
    verified: true
  }
];

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const addToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: 1,
        image: product.image
      }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="bg-zinc-900 text-white py-3 px-4 flex items-center justify-between text-sm">
          <span className="text-center flex-1">🌱 Carbon Neutral Shipping on Orders Over $100</span>
          <button
            onClick={() => setAnnouncementVisible(false)}
            className="ml-4 hover:opacity-70 transition-opacity"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-zinc-200">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo - Geometric Mark + Wordmark */}
          <div className="flex items-center gap-3">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/brand-logo-CsXdzvTzJ3Ey.webp"
              alt="Brand Logo"
              className="w-7 h-7"
            />
            <span className="font-bold tracking-tighter text-base hidden sm:inline uppercase text-zinc-900">Engineered</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-emerald-600 transition-colors">Shop</a>
            <a href="#" className="text-sm font-medium hover:text-emerald-600 transition-colors">About</a>
            <a href="#" className="text-sm font-medium hover:text-emerald-600 transition-colors">Sustainability</a>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Search (hidden on mobile) */}
            <div className="hidden lg:flex items-center bg-zinc-100 rounded-md px-3 py-2">
              <Search size={16} className="text-zinc-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent ml-2 text-sm outline-none w-32"
              />
            </div>

            {/* Cart Icon */}
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="relative p-2 hover:bg-zinc-100 rounded-md transition-colors"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-zinc-100 rounded-md transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 bg-white py-4 px-4 space-y-3">
            <a href="#" className="block text-sm font-medium hover:text-emerald-600">Shop</a>
            <a href="#" className="block text-sm font-medium hover:text-emerald-600">About</a>
            <a href="#" className="block text-sm font-medium hover:text-emerald-600">Sustainability</a>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      )}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white border-l border-zinc-200 transform transition-transform duration-300 ease-out overflow-y-auto ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold tracking-tight">Shopping Cart</h2>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 hover:bg-zinc-100 rounded-md transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center">
              <div>
                <ShoppingBag size={48} className="mx-auto mb-4 text-zinc-300" />
                <p className="text-zinc-500">Your cart is empty</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-4 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-zinc-200">
                    <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded bg-zinc-100" />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm mb-1">{item.title}</h3>
                      <p className="text-sm text-zinc-500 mb-2">${item.price}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 border border-zinc-200 rounded hover:bg-zinc-100 transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 border border-zinc-200 rounded hover:bg-zinc-100 transition-colors text-sm"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-xs text-zinc-500 hover:text-red-600 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-200 pt-4 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Shipping</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between text-base font-semibold border-t border-zinc-200 pt-4">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-md font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                  Checkout
                </Button>
                <Button
                  onClick={() => setCartOpen(false)}
                  variant="outline"
                  className="w-full border-zinc-200 hover:bg-zinc-50 py-3 rounded-md transition-all duration-300"
                >
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 lg:py-32 border-b border-zinc-200">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                  Engineered for Daily Utility
                </h1>
                <p className="text-lg md:text-xl text-zinc-600 leading-relaxed">
                  Sustainably sourced, built to last a lifetime. Premium products designed with functional minimalism at their core.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-md font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                  Shop the Collection
                </Button>
                <Button variant="outline" className="border-zinc-900 text-zinc-900 hover:bg-zinc-50 px-8 py-3 rounded-md font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                  Watch Film
                </Button>
              </div>
            </div>

            {/* Right: Product Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-100 group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/hero-product-showcase-Df6iQQyXbLQ3ij4yaU8SQd.webp"
                alt="Hero Product"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions Grid */}
      <section className="py-16 md:py-24 border-b border-zinc-200">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Worldwide Shipping', desc: 'On orders over $100' },
              { icon: Award, title: 'Lifetime Warranty', desc: 'Guaranteed quality' },
              { icon: Leaf, title: 'Carbon Neutral', desc: 'Sustainable practices' },
              { icon: Star, title: '5-Star Rated', desc: 'By design professionals' }
            ].map((item, idx) => (
              <div key={idx} className="text-center space-y-3">
                <item.icon size={32} className="mx-auto text-zinc-900" />
                <h3 className="font-semibold text-sm uppercase tracking-widest text-zinc-900">{item.title}</h3>
                <p className="text-sm text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Collections */}
      <section className="py-16 md:py-24 border-b border-zinc-200">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">Curated Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Feature */}
            <div className="md:col-span-2 md:row-span-2 relative aspect-square md:aspect-auto overflow-hidden rounded-lg bg-zinc-100 group cursor-pointer">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp"
                alt="Essential Kits"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Essential Kits</h3>
                  <p className="text-white/80 text-sm flex items-center gap-2">
                    Explore <ChevronRight size={16} />
                  </p>
                </div>
              </div>
            </div>

            {/* Small Features */}
            {[
              { title: 'New Arrivals', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/collection-new-arrivals-Dfo7e9iipMnMamp2gdT6ff.webp' },
              { title: 'Best Sellers', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/lifestyle-collection-fTT9gQNSYrhAA38pamZtLJ.webp' }
            ].map((collection, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden rounded-lg bg-zinc-100 group cursor-pointer">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{collection.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16 md:py-24 border-b border-zinc-200">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map(product => (
              <div key={product.id} className="group">
                {/* Product Image */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-zinc-100 mb-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-md text-xs uppercase tracking-widest font-bold">
                      {product.badge}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">{product.category}</p>
                  <h3 className="text-lg font-semibold tracking-tight group-hover:text-emerald-600 transition-colors">{product.title}</h3>

                  {/* Pricing */}
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-zinc-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  {/* Color Swatches */}
                  {product.colors && (
                    <div className="flex gap-2">
                      {product.colors.map((color, idx) => (
                        <div
                          key={idx}
                          className="w-5 h-5 rounded-full border-2 border-zinc-300 hover:border-emerald-600 transition-colors cursor-pointer"
                          title={color}
                          style={{
                            backgroundColor: color === 'Silver' ? '#c0c0c0' : color === 'Black' ? '#000' : color === 'Gold' ? '#ffd700' : color === 'Brown' ? '#8b4513' : color === 'Tan' ? '#d2b48c' : color === 'White' ? '#fff' : color === 'Cream' ? '#fffdd0' : color === 'Natural' ? '#f5deb3' : color === 'Charcoal' ? '#36454f' : color === 'Sage' ? '#9dc183' : color === 'Walnut' ? '#5c4033' : '#e8e8e8'
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Add to Cart Button */}
                  <Button
                    onClick={() => addToCart(product)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-md font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-4"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 md:py-24 border-b border-zinc-200 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/testimonial-hero-SdPDbrHRjh2dR9H4kpt2Em.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">Customer Social Proof</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(testimonial => (
              <div key={testimonial.id} className="bg-white/95 backdrop-blur-sm border border-zinc-200 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-emerald-600 text-emerald-600" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold">Verified Buyer</span>
                  )}
                </div>
                <p className="text-zinc-700 leading-relaxed">{testimonial.text}</p>
                <div className="pt-4 border-t border-zinc-200">
                  <p className="font-semibold text-sm">{testimonial.author}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 border-b border-zinc-200 bg-zinc-50">
        <div className="container max-w-2xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Stay Updated</h2>
            <p className="text-lg text-zinc-600">Get exclusive access to new collections and sustainability insights.</p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4 py-3 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
            <Button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-md font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Subscribe
            </Button>
          </form>

          {newsletterSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-md text-sm font-medium">
              ✓ Thank you for subscribing!
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 text-white py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663682887495/3M5yYjjmSbECXdzvTzJ3Ey/brand-logo-CsXdzvTzJ3Ey.webp"
                  alt="Brand Logo"
                  className="w-7 h-7"
                />
                <span className="font-bold tracking-tighter uppercase text-white">Engineered</span>
              </div>
              <p className="text-sm text-zinc-400">Built to last. Designed to inspire.</p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-widest">Shop</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-widest">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="border-t border-zinc-800 pt-12 space-y-6">
            <div className="flex gap-4 flex-wrap">
              <span className="text-xs uppercase tracking-widest text-zinc-400">We Accept</span>
              <div className="flex gap-3 text-xs text-zinc-500">
                <span>Visa</span>
                <span>Mastercard</span>
                <span>Apple Pay</span>
                <span>PayPal</span>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 space-y-4 md:space-y-0">
              <p>&copy; 2026 Engineered. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
