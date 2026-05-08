/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRightCircle, 
  Play, 
  User, 
  Building,
  PhoneCall,
  MessageSquare,
  Package, 
  Coffee, 
  Utensils, 
  Eye, 
  Target, 
  Cpu, 
  Star, 
  CheckCircle2, 
  Facebook, 
  Twitter, 
  Youtube, 
  Instagram,
  Linkedin,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Search,
  Settings,
  Heart,
  Lightbulb,
  Clock,
  Leaf,
  Layers,
  ArrowUp,
  Menu,
  Monitor,
  X,
  ShoppingBag,
  Sparkles,
  Smartphone,
  Landmark,
  PlusSquare,
  BookOpen,
  Radio,
  Bed,
  Car,
  CreditCard,
  GraduationCap,
  Diamond,
  ShoppingCart,
  Gem,
  Gift,
  Home,
  UtensilsCrossed,
  Activity,
  GlassWater,
  Cake,
  LayoutDashboard,
  Upload,
  Scissors,
  Truck,
  Timer
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// --- Components ---

const TopBar = () => (
  <div className="bg-[#121212] text-white py-2 px-4 text-xs lg:text-sm hidden md:block">
    <div className="max-w-7xl mx-auto flex justify-center items-center space-x-6">
      <div className="flex items-center space-x-2">
        <Phone size={14} className="text-[#f6b914]" />
        <span>+91 9871713676</span>
      </div>
      <div className="flex items-center space-x-2 border-l border-gray-700 pl-6">
        <Mail size={14} className="text-[#f6b914]" />
        <span>info@spppl.in</span>
      </div>
      <div className="flex items-center space-x-2 border-l border-gray-700 pl-6">
        <MapPin size={14} className="text-[#f6b914]" />
        <span>Noida, Uttar Pradesh</span>
      </div>
    </div>
  </div>
);

const Navbar = ({ setPage, currentPage, onOpenOrder }: { setPage: (p: string) => void, currentPage: string, onOpenOrder: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-[60] border-b border-gray-100 py-4 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-12">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <img 
              src="https://static.wixstatic.com/shapes/895e2c_b95cb9e5b8d84b41883b14d99d04e47c.svg" 
              alt="Solar Logo" 
              className="h-10 w-auto"
              loading="eager"
              fetchPriority="high"
              width="150"
              height="40"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="hidden lg:flex items-center space-x-8 font-medium text-gray-800">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setPage(item.id)} 
                className={`relative py-1 transition-colors cursor-pointer ${currentPage === item.id ? "text-[#f6b914]" : "hover:text-[#f6b914]"}`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div 
                    layoutId="activeUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#f6b914] rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}

            {/* Services Mega Menu */}
            <div className="relative group/mega py-1">
              <button className={`flex items-center transition-colors cursor-pointer ${currentPage.startsWith('service-') ? "text-[#f6b914]" : "hover:text-[#f6b914]"}`}>
                Services <ChevronDown size={14} className="ml-1 group-hover/mega:rotate-180 transition-transform" />
              </button>
              <div className="fixed top-[4.5rem] left-0 right-0 w-full bg-white shadow-2xl p-8 opacity-0 invisible group-hover/mega:opacity-100 group-hover/mega:visible transition-all transform translate-y-4 group-hover/mega:translate-y-0 z-50 border-t border-gray-100 grid grid-cols-12 gap-10 overflow-hidden px-20">
                 {/* Options Library */}
                 <div className="col-span-3 border-r border-gray-100 pr-10 space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Options Library</h4>
                    <div className="grid grid-cols-3 gap-2">
                       {[
                        "https://solarprint.com/products/rigid-box/book-fold-hinged-rigid-box-packaging.jpg",
                        "https://solarprint.com/products/rigid-box/drawer-slider-rigid-boxes.jpg",
                        "https://solarprint.com/products/rigid-box/magnetic-closure-luxury-boxes.jpg",
                        "https://solarprint.com/products/rigid-box/premium-gift-presentation-box.jpg",
                        "https://solarprint.com/products/rigid-box/cosmetic-herbal-product-box.jpg",
                        "https://solarprint.com/products/rigid-box/premium-drawer-gift-box.jpg"
                      ].map((img, i) => (
                        <div key={i} className="aspect-square bg-white rounded-lg overflow-hidden hover:scale-110 transition-transform shadow-sm">
                          <img src={img} alt="box" loading="lazy" width="80" height="80" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all" />
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                        Customize your packaging with Solar's expanding library of materials and finishes.
                      </p>
                      <button className="text-[#f6b914] text-[9px] font-bold uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform">
                         View Library <ArrowRightCircle size={12} className="ml-2" />
                      </button>
                    </div>
                 </div>

                 {/* Products Grid */}
                 <div className="col-span-9 space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">OUR SERVICES</h4>
                      <button onClick={() => { setPage('home'); }} className="text-[9px] font-bold text-[#f6b914] uppercase tracking-widest hover:underline transition-all">View All Products</button>
                    </div>
                    <div className="grid grid-cols-3 gap-x-10 gap-y-6">
                      {[
                        { id: 'service-mono', title: 'Mono Cartons', img: 'https://solarprint.com/products/rigid-box/drawer-slider-rigid-boxes.jpg' },
                        { id: 'service-rigid', title: 'Rigid Boxes', img: 'https://solarprint.com/products/rigid-box/book-fold-hinged-rigid-box-packaging.jpg' },
                        { id: 'service-cosmetic', title: 'Cosmetic Packaging', img: 'https://solarprint.com/products/rigid-box/cosmetic-herbal-product-box.jpg' },
                        { id: 'service-food', title: 'Food Packaging', img: 'https://static.wixstatic.com/media/895e2c_a61d60dee25d4007b06ae9155af432a2~mv2.webp' },
                        { id: 'service-ecommerce', title: 'Ecommerce Packaging', img: 'https://static.wixstatic.com/media/7fa905_4dd6d0f0e3cf45d2964bc9952b3645ab~mv2.jpg' },
                        { id: 'service-commercial', title: 'Commercial Printing', img: 'https://static.wixstatic.com/media/895e2c_5265787ee9af452d8324707987a27fd0~mv2.webp' },
                        { id: 'service-perfume', title: 'Perfume Packaging', img: 'https://solarprint.com/products/rigid-box/magnetic-closure-luxury-boxes.jpg' },
                        { id: 'service-display', title: '3D Display Units', img: 'https://static.wixstatic.com/media/895e2c_a0fc695fb6b74aa1a40665edf4c6fa02~mv2.gif' },
                        { id: 'service-business-kits', title: 'Business Kits', img: 'https://static.wixstatic.com/media/895e2c_282ecba4872a47faa21e29fe598f7f42~mv2.webp' },
                      ].map((item) => (
                        <button 
                          key={item.id}
                          onClick={() => { setPage(item.id); }}
                          className="flex items-center group/item text-left space-x-4 cursor-pointer hover:bg-[#f6b914] p-3 rounded-2xl transition-all"
                        >
                          <div className="w-14 h-14 bg-white rounded-xl overflow-hidden shrink-0 group-hover/item:shadow-lg transition-all border border-gray-50 group-hover/item:border-white/20">
                            <img src={item.img} alt={item.title} loading="lazy" width="60" height="60" className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" />
                          </div>
                          <h5 className="font-bold text-[#121212] flex items-center group-hover/item:text-black transition-colors uppercase text-[11px] tracking-tight">
                            {item.title}
                          </h5>
                        </button>
                      ))}
                    </div>
                 </div>
              </div>
            </div>

            {/* Box Style Mega Menu */}
            <div className="relative group/box py-1">
              <button className={`flex items-center transition-colors cursor-pointer ${currentPage === 'box-style' ? "text-[#f6b914]" : "hover:text-[#f6b914]"}`}>
                Box Style <ChevronDown size={14} className="ml-1 group-hover/box:rotate-180 transition-transform" />
              </button>
              <div className="fixed top-[4.5rem] left-0 right-0 w-full bg-white shadow-2xl p-8 opacity-0 invisible group-hover/box:opacity-100 group-hover/box:visible transition-all transform translate-y-4 group-hover/box:translate-y-0 z-50 border-t border-gray-100 grid grid-cols-12 gap-10 overflow-hidden px-20">
                 {/* Styles Library */}
                 <div className="col-span-9 space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">POPULAR BOX STYLES</h4>
                      <button onClick={() => { setPage('projects'); }} className="text-[9px] font-bold text-[#f6b914] uppercase tracking-widest hover:underline transition-all">View All Styles</button>
                    </div>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                      {[
                        { title: 'Magnetic Closure Box', img: 'https://solarprint.com/products/rigid-box/magnetic-closure-luxury-boxes.jpg' },
                        { title: 'Rigid Drawer Box', img: 'https://solarprint.com/products/rigid-box/drawer-slider-rigid-boxes.jpg' },
                        { title: 'Shoulder Neck Box', img: 'https://solarprint.com/products/rigid-box/premium-gift-presentation-box.jpg' },
                        { title: 'Two Piece Box', img: 'https://solarprint.com/products/rigid-box/premium-drawer-gift-box.jpg' },
                        { title: 'Custom Shaped Rigid Box', img: 'https://solarprint.com/products/rigid-box/cosmetic-herbal-product-box.jpg' },
                        { title: 'Book Style Rigid Box', img: 'https://solarprint.com/products/rigid-box/book-fold-hinged-rigid-box-packaging.jpg' },
                        { title: 'Hinged Lid Rigid Box', img: 'https://solarprint.com/products/rigid-box/premium-gift-presentation-box.jpg' },
                      ].map((item, i) => (
                        <button 
                          key={i}
                          onClick={() => { setPage('projects'); }}
                          className="flex items-center group/item text-left space-x-4 cursor-pointer bg-gray-50/50 p-2 rounded-xl border border-transparent hover:border-[#f6b914]/20 hover:bg-[#f6b914] hover:shadow-md transition-all"
                        >
                          <div className="w-12 h-12 bg-white rounded-lg overflow-hidden shrink-0 shadow-sm">
                            <img src={item.img} alt={item.title} loading="lazy" width="50" height="50" className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" />
                          </div>
                          <h5 className="font-bold text-[#121212] group-hover/item:text-black transition-colors text-[12px] tracking-tight">
                            {item.title}
                          </h5>
                        </button>
                      ))}
                    </div>
                 </div>

                 {/* Call to Actions */}
                 <div className="col-span-3 border-l border-gray-100 pl-10 space-y-6 bg-gradient-to-br from-white to-gray-50 flex flex-col justify-center rounded-r-3xl">
                    <div className="space-y-4">
                       <h4 className="text-[11px] font-bold text-[#121212] uppercase tracking-widest">Connect With Us</h4>
                       <button onClick={() => setPage('contact')} className="w-full bg-white border-2 border-[#121212] text-[#121212] py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-[#121212] hover:text-white transition-all shadow-sm">
                          <Mail size={14} />
                          <span>Email Us</span>
                       </button>
                       <button className="w-full bg-[#f6b914] text-black py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-[#e5a812] transition-all shadow-md">
                          <Phone size={14} />
                          <span>Call Us</span>
                       </button>
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium italic text-center">Solar Print: Defining Excellence Since 1975</p>
                 </div>
              </div>
            </div>

            {[
              { id: 'projects', label: 'Projects' },
              { id: 'faq', label: 'FAQs' },
              { id: 'contact', label: 'Contact Us' }
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setPage(item.id)} 
                className={`relative py-1 transition-colors cursor-pointer ${currentPage === item.id ? "text-[#f6b914]" : "hover:text-[#f6b914]"}`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div 
                    layoutId="activeUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#f6b914] rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right side contact stuff */}
        <div className="hidden lg:flex items-center space-x-6">
           <div className="flex items-center space-x-3 text-sm font-bold text-gray-800">
              <div className="w-10 h-10 flex items-center justify-center">
                 <img src="https://cdn-icons-png.flaticon.com/128/3616/3616154.png" alt="phone" width="32" height="32" className="w-8 h-8" />
              </div>
              <span>+91 9871713676</span>
           </div>

           <div className="flex items-center space-x-2">
              <a href="https://wa.me/919871713676" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center bg-[#eefaf4] border border-[#25d366]/10 rounded-xl text-[#25d366] hover:bg-[#25d366] hover:text-white transition-all shadow-sm">
                <img src="https://cdn-icons-png.flaticon.com/128/15713/15713434.png" alt="whatsapp" width="24" height="24" className="w-6 h-6" />
              </a>
              <button onClick={() => setPage('contact')} className="w-10 h-10 flex items-center justify-center bg-[#fff8ef] border border-[#f6b914]/10 rounded-xl text-[#f6b914] hover:bg-[#f6b914] hover:text-white transition-all shadow-sm">
                <img src="https://cdn-icons-png.flaticon.com/128/10703/10703211.png" alt="email" width="24" height="24" className="w-6 h-6" />
              </button>
              <button 
                onClick={onOpenOrder}
                className="bg-[#121212] text-white px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#f6b914] transition-all shadow-lg active:scale-95 ml-2"
              >
                Make an order
              </button>
           </div>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
            />
            
            {/* Slide-out Menu */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-y-0 right-0 w-[80%] max-w-[400px] bg-white z-[100] shadow-2xl flex flex-col h-full"
            >
              {/* Menu Header with Close Button */}
              <div className="flex items-center justify-between p-6 border-b border-gray-50">
                <div className="flex items-center">
                  <img 
                    src="https://static.wixstatic.com/shapes/895e2c_b95cb9e5b8d84b41883b14d99d04e47c.svg" 
                    alt="Solar Logo" 
                    className="h-8 w-auto"
                    loading="lazy"
                    width="120"
                    height="32"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Menu Links */}
              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
                <button onClick={() => { setPage('home'); setIsOpen(false); }} className="block w-full text-left font-bold text-xl text-[#121212] hover:text-[#f6b914] transition-colors">Home</button>
                <button onClick={() => { setPage('about'); setIsOpen(false); }} className="block w-full text-left font-bold text-xl text-[#121212] hover:text-[#f6b914] transition-colors">About Us</button>
                <button onClick={() => { setPage('projects'); setIsOpen(false); }} className="block w-full text-left font-bold text-xl text-[#121212] hover:text-[#f6b914] transition-colors">Projects</button>
                
                {/* Mobile Services Accordion */}
                <div className="space-y-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      const target = e.currentTarget.nextElementSibling;
                      if (target) {
                        target.classList.toggle('hidden');
                        const icon = e.currentTarget.querySelector('.chevron-icon');
                        if (icon) icon.classList.toggle('rotate-180');
                      }
                    }}
                    className="flex items-center justify-between w-full text-left font-black text-2xl text-[#121212]"
                  >
                    Services <ChevronDown size={20} className="chevron-icon transition-transform" />
                  </button>
                  <div className="hidden pl-4 space-y-4 border-l-2 border-gray-50 ml-2">
                    {[
                      { id: 'service-mono', label: 'Mono Cartons' },
                      { id: 'service-rigid', label: 'Rigid Boxes' },
                      { id: 'service-cosmetic', label: 'Cosmetic Packaging' },
                      { id: 'service-food', label: 'Food Packaging' },
                      { id: 'service-ecommerce', label: 'Ecommerce Packaging' },
                      { id: 'service-commercial', label: 'Commercial Printing' },
                      { id: 'service-perfume', label: 'Perfume Packaging' },
                      { id: 'service-display', label: '3D Display Units' },
                      { id: 'service-business-kits', label: 'Business Kits' },
                      { id: 'service-stationery', label: 'Stationery Printing' },
                    ].map((s) => (
                      <button 
                        key={s.id} 
                        onClick={() => { setPage(s.id); setIsOpen(false); }} 
                        className="block w-full text-left text-lg font-bold text-gray-500 hover:text-[#f6b914] transition-colors"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Box Style Accordion */}
                <div className="space-y-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      const target = e.currentTarget.nextElementSibling;
                      if (target) {
                        target.classList.toggle('hidden');
                        const icon = e.currentTarget.querySelector('.chevron-icon');
                        if (icon) icon.classList.toggle('rotate-180');
                      }
                    }}
                    className="flex items-center justify-between w-full text-left font-black text-2xl text-[#121212]"
                  >
                    Box Style <ChevronDown size={20} className="chevron-icon transition-transform" />
                  </button>
                  <div className="hidden pl-4 space-y-4 border-l-2 border-gray-50 ml-2">
                    {[
                      'Magnetic Closure Box',
                      'Rigid Drawer Box',
                      'Shoulder Neck Box',
                      'Two Piece Box',
                      'Custom Shaped Rigid Box',
                      'Book Style Rigid Box',
                      'Hinged Lid Rigid Box',
                    ].map((style, i) => (
                      <button 
                        key={i} 
                        onClick={() => { setPage('projects'); setIsOpen(false); }} 
                        className="block w-full text-left text-lg font-bold text-gray-500 hover:text-[#f6b914] transition-colors"
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => { setPage('faq'); setIsOpen(false); }} className="block w-full text-left font-bold text-xl text-[#121212] hover:text-[#f6b914] transition-colors">FAQs</button>
                <button onClick={() => { setPage('contact'); setIsOpen(false); }} className="block w-full text-left font-bold text-xl text-[#121212] hover:text-[#f6b914] transition-colors">Contact Us</button>
              </div>

              {/* Menu Footer */}
              <div className="p-6 bg-gray-50 space-y-4">
                <div className="space-y-1">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Quick Contact</p>
                   <p className="text-lg font-bold text-[#121212]">+91 9871713676</p>
                </div>
                <button 
                  onClick={() => { onOpenOrder(); setIsOpen(false); }}
                  className="w-full bg-[#f6b914] text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#f6b914]/20 active:scale-95 transition-all"
                >
                  Make an Order
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FAQPage = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const faqs = [
    { q: "What is the minimum order quantity for custom packaging?", a: "The minimum order quantity (MOQ) for custom packaging starts from 1,000 units. This standard helps maintain manufacturing efficiency and provides the best factory-direct pricing for our clients across all product categories." },
    { q: "What is the difference between a rigid box and a mono carton?", a: "The main difference between a rigid box and a mono carton lies in construction and durability. A rigid box is made from thick, heavy-duty paperboard wrapped in premium materials like fabric or leatherette. It is pre-formed, offers excellent protection, and provides a luxurious feel. A mono carton (folding carton) is made from thinner, single-ply paperboard, delivered flat, and folded when needed." },
    { q: "How long does custom packaging take to manufacture?", a: "Typical manufacturing time is 7 to 10 business days. Smaller quantities may be ready in 7 days, while larger orders can take 10+ days. Artwork approval impacts the timeline most." },
    { q: "Can you do custom size packaging boxes?", a: "Yes, we can manufacture packaging boxes in any custom size. Whether you need a small box for jewelry, a tall box for perfume, or uniquely shaped, we can create solutions tailored exactly to your measurements." },
    { q: "Do you provide packaging design service?", a: "Yes, for a design fee. Our team handles everything from structural design to graphic layout (logos, colors, typography, etc.)." },
    { q: "What materials do you use for food packaging?", a: "We use food-grade paper, non-toxic, grease-resistant, and often coated or laminated to prevent moisture absorption. Options include kraft paper or white food-grade board." },
    { q: "Is your food packaging FDA/FSSAI compliant?", a: "Yes, fully compliant with both FDA and FSSAI (Food Safety and Standards Authority of India) regulations. Our materials are tested and certified for direct food contact." },
    { q: "Do you supply pan India or only Noida?", a: "We supply across India (pan India) as well as to international markets. Our logistics network serves all states and union territories, including major metros and remote locations." },
    { q: "What is offset printing vs digital?", a: "Offset transfers ink from metal plates to material, making it cost-effective for large runs (500+) with precise color matching. Digital applies ink directly from a file, ideal for small quantities (<500), fast turnaround, and customization." },
    { q: "Can you print Pantone colors accurately?", a: "Yes, using the Pantone Matching System (PMS) for industry-standard consistency. Pre-mixed inks ensure exact color matching with no variation between production runs." },
    { q: "Do you offer UV coating and embossing finishing?", a: "Yes, both. UV coating provides a high-gloss finish, while embossing adds 3D texture and elegance. They can be used separately or together for a luxurious effect." },
    { q: "How do I send artwork files for printing?", a: "You can email files in .cdr, .ai, .eps, .pdf, or high-resolution PDF. Vector formats are preferred. Prepare files with outlines, 300 DPI images, and 3mm bleed." },
    { q: "Do you offer a proof before bulk printing?", a: "Yes, digital (PDF) and physical (printed sample) proofs are available for a fee to review colors, layout, and finishes before production runs." },
    { q: "Do you work with startups or only large brands?", a: "We work with all clients. For startups, we offer cost-effective digital printing; for large brands, we provide offset printing at scale, advanced finishes, and custom rigid boxes." },
    { q: "Can I visit your Noida facility before placing an order?", a: "Yes, by prior appointment Monday-Friday during business hours. You can see our presses, browse swatches, and review samples." },
    { q: "Do you export packaging outside India?", a: "Yes, to North America, Europe, Australia, Middle East, Africa, and Asia. Our services include coordination with freight forwarders and handling all documentation." },
    { q: "What industries do you specialize in?", a: "Perfume/cosmetics, food/beverage, jewelry/watches, electronics, pharmaceuticals, gifting/retail, e-commerce, and luxury goods." },
    { q: "Can you make magnetic closure rigid boxes?", a: "Yes, popular for luxury items. Secure snap closure with variations like book-style, neck-style, or drawer-style. Magnet strength is adjusted based on product weight." },
    { q: "Can mono cartons be made tamper proof?", a: "Yes, with tamper-evident glue seals, perforated strips, breakable tabs, shrink wrap, etc., meeting safety standards for food and pharma." },
    { q: "Do you make floor standing display units in India?", a: "Yes, in metal, acrylic, wood, or MDF. Production and logistics are handled at our facility for delivery across India." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="bg-white min-h-screen"
    >
      <section className="bg-[#121212] py-24 md:py-48 text-center relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://static.wixstatic.com/media/895e2c_36db9930d4a144cfacd94858b3940b1e~mv2.gif" 
            alt="FAQ Background" 
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover opacity-40 shadow-inner"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/90 via-[#121212]/40 to-[#121212]" />
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-white font-display mb-6 relative z-10">Frequently Asked <br /><span className="text-[#f6b914]">Questions</span></h1>
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <p className="text-gray-300 text-[13px] md:text-lg font-medium drop-shadow-lg leading-relaxed">Everything you need to know about our premium packaging production, printing process, and logistics.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`group border rounded-xl md:rounded-2xl transition-all duration-300 overflow-hidden ${openIndex === idx ? 'border-[#f6b914] bg-[#fcfcfc] shadow-xl shadow-[#f6b914]/5' : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'}`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between"
                >
                  <h3 className={`text-sm md:text-lg font-bold font-display pr-8 transition-colors ${openIndex === idx ? 'text-[#f6b914]' : 'text-[#121212]'}`}>
                    <span className="opacity-30 mr-2 text-xs not-italic">0{idx + (idx < 9 ? 1 : 1)}</span>
                    {faq.q}
                  </h3>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${openIndex === idx ? 'bg-[#f6b914] border-[#f6b914] text-white rotate-180' : 'border-gray-200 text-gray-400 group-hover:border-[#f6b914] group-hover:text-[#f6b914]'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8">
                        <div className="pt-4 border-t border-gray-100">
                          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-[#fbfbfb]">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#121212]">Still have questions?</h2>
          <p className="text-gray-500 text-sm md:text-base">Contact our production specialists directly for more detailed inquiries.</p>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                <Mail className="text-[#f6b914]" size={20} />
                <span className="font-bold text-sm md:text-base">info@spppl.in</span>
             </div>
             <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                <Phone className="text-[#f6b914]" size={20} />
                <span className="font-bold text-sm md:text-base">+91 9871713676</span>
             </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const AboutUsPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white">
    {/* Page Title Section */}
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <img 
        src="https://static.wixstatic.com/media/895e2c_01ce5474ff7045bdb30afd056d2d68ac~mv2.webp" 
        className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        loading="eager"
        fetchPriority="high"
        alt="About Background"
      />
      <div className="relative z-10 text-center space-y-4 px-6 md:px-0">
        <h4 className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[10px] md:text-sm">Solar Print Process</h4>
        <h1 className="text-3xl md:text-5xl font-bold text-white font-display">About <span className="text-[#f6b914]">Us</span></h1>
      </div>
    </section>

    {/* Who We Are */}
    <AnimatedSection className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="text-xl font-bold text-[#f6b914] uppercase tracking-widest">About Us</h1>
              <h2 className="text-3xl md:text-5xl font-bold text-[#121212] leading-tight">Solar Print Process</h2>
            </div>
            <div className="space-y-4 md:space-y-6 text-gray-600 text-sm md:text-lg leading-relaxed">
              <h3 className="text-xl font-bold text-[#121212]">Who We Are?</h3>
              <p>
                Established in 1975, Solar Print Process Pvt Ltd is a renowned Process-Driven Company with a rich legacy of delivering incomparable excellence for Industry Leaders, Corporate Giants and individuals over decades.
              </p>
              <p>
                SOLAR's footprints can be found all across Indian Metros with offices in New Delhi, Mumbai, Kolkata & Hyderabad and the main facility in Noida, spread over 3 acres with 200,000+ square feet of workspace.
              </p>
            </div>
          </div>
          <div className="relative group">
            <img 
              src="https://static.wixstatic.com/media/895e2c_75c55aba28a9490eba3a333da2bd2e87~mv2.jpg" 
              className="rounded-2xl md:rounded-[3rem] shadow-2xl transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              width="600"
              height="400"
              alt="Facility"
            />
            <div className="absolute -bottom-2 -right-2 md:-bottom-10 md:-right-10 bg-[#f6b914] text-white p-4 md:p-12 rounded-xl md:rounded-[2.5rem] shadow-2xl">
              <h3 className="text-2xl md:text-4xl font-bold">48+</h3>
              <p className="text-[8px] md:text-xs uppercase tracking-widest font-bold mt-1 text-white/80">Years Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>

    {/* What We Do */}
    <section className="py-16 md:py-24 bg-[#121212] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px]">What We Do?</h4>
          <h2 className="text-2xl md:text-3xl font-bold font-display">Unparalleled Services</h2>
          <p className="text-gray-400 text-sm md:text-base">We provide complete and unparalleled services ranging across 3 specialized divisions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {[
            { 
              title: "Mainline Packaging", 
              desc: "Printed Cartons, Mono Cartons, Gift boxes, Retail Packs, Value Added Packs and more.", 
              icon: <Package size={32} /> 
            },
            { 
              title: "Commercial Printing", 
              desc: "Magazines, Periodicals, Educational Books, Point-of-Sale (PoS) and more", 
              icon: <Layers size={32} /> 
            },
            { 
              title: "3D Display Units", 
              desc: "PoS Collaterals, Retail Display Units and much more.", 
              icon: <Cpu size={32} /> 
            },
          ].map((item, idx) => (
            <div key={idx} className="group bg-white/5 p-8 md:p-12 rounded-2xl md:rounded-[3rem] border border-white/10 hover:bg-[#f6b914] transition-all duration-500 group">
              <div className="text-[#f6b914] group-hover:text-white mb-6 md:mb-10 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm md:text-base group-hover:text-white/90 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Us */}
    <AnimatedSection className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8 md:space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px]">Why Choose Us?</h4>
              <h2 className="text-2xl md:text-4xl font-bold text-[#121212] leading-tight">Decades of <br/>Printing Excellence</h2>
            </div>
            <div className="space-y-6 text-gray-600 text-sm md:text-lg leading-relaxed font-medium">
              <p>With over 40 years of experience, we have consistently delivered excellence to global corporate giants, legacy businesses, small enterprises, and personal printing and production.</p>
              <p>Our in-house production facility is spread across 3 acres, encompassing 200,000 sq. ft. of workspace area, equipped with state-of-the-art technology.</p>
              
              <div className="space-y-4 pt-4">
                <h4 className="font-bold text-[#121212] uppercase tracking-widest text-[10px]">Advanced Technology</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-xs md:text-sm text-gray-500 list-disc pl-5">
                  <li>Komoris (2, 4, 6 and 8-colour)</li>
                  <li>Heidelbergs with inline UV coaters</li>
                  <li>HP Indigo 4-Color Digital Printer</li>
                  <li>High-Speed Laminators</li>
                  <li>Folder Gluers & Die Cutters</li>
                  <li>Rigid and Flute Box-making units</li>
                </ul>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="font-bold text-[#121212] uppercase tracking-widest text-[10px]">Process Integrity</h4>
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div className="p-4 bg-[#fbfbfb] rounded-xl hover:bg-[#f6b914]/5 transition-colors border border-transparent hover:border-[#f6b914]/10">
                    <h5 className="font-bold text-[10px] md:text-xs mb-1">Ink Kitchen</h5>
                    <p className="text-[9px] md:text-[10px] text-gray-400">Precision ink mixing for color consistency.</p>
                  </div>
                  <div className="p-4 bg-[#fbfbfb] rounded-xl hover:bg-[#f6b914]/5 transition-colors border border-transparent hover:border-[#f6b914]/10">
                    <h5 className="font-bold text-[10px] md:text-xs mb-1">Quality Lab</h5>
                    <p className="text-[9px] md:text-[10px] text-gray-400">Ensuring process integrity at every step.</p>
                  </div>
                  <div className="p-4 bg-[#fbfbfb] rounded-xl hover:bg-[#f6b914]/5 transition-colors border border-transparent hover:border-[#f6b914]/10">
                    <h5 className="font-bold text-[10px] md:text-xs mb-1">Pre-press & CTP</h5>
                    <p className="text-[9px] md:text-[10px] text-gray-400">Streamlined file preparation and production.</p>
                  </div>
                  <div className="p-4 bg-[#fbfbfb] rounded-xl hover:bg-[#f6b914]/5 transition-colors border border-transparent hover:border-[#f6b914]/10">
                    <h5 className="font-bold text-[10px] md:text-xs mb-1">Expert Technicians</h5>
                    <p className="text-[9px] md:text-[10px] text-gray-400">Specialists in color correction and finishing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative order-1 lg:order-2 h-[350px] md:h-[600px] lg:h-[700px] mt-8 lg:mt-0">
            <div className="h-full rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 relative group">
               <img 
                src="https://static.wixstatic.com/media/895e2c_75c55aba28a9490eba3a333da2bd2e87~mv2.jpg" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" 
                loading="lazy"
                width="800"
                height="600"
                alt="Solar Production Facility" 
               />
               
               <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/40 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-24 h-24 md:w-48 md:h-48 bg-[#fbfbfb] rounded-xl md:rounded-[2rem] border border-gray-100 -z-10" id="bg-decoration-bottom" />
            <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-16 h-16 md:w-32 md:h-32 bg-[#f6b914]/5 rounded-full -z-10" id="bg-decoration-top" />
          </div>
        </div>
      </div>
    </AnimatedSection>

    {/* Journey */}
    <section className="py-24 bg-[#121212] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center lg:items-start text-center lg:text-left">
          <div className="lg:w-1/3 sticky top-32 w-full max-w-md">
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden border-4 md:border-8 border-white/10 shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-700">
               <img 
                src="https://static.wixstatic.com/media/895e2c_4f72420fc71f450bbea2aa3be8f53491~mv2.webp" 
                className="w-full h-full object-cover"
                loading="lazy"
                width="400"
                height="533"
                alt="Lt. Shri Prem Prakash Khurana"
               />
               <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-xl font-bold leading-tight">Lt. Shri Prem Prakash Khurana</h3>
                  <p className="text-xs text-[#f6b914] font-bold uppercase tracking-widest mt-1">Our Founder</p>
               </div>
            </div>
          </div>
          
          <div className="lg:w-2/3 space-y-12 w-full">
            <div className="space-y-4 flex flex-col items-center lg:items-start">
              <h4 className="text-[#f6b914] font-bold uppercase tracking-widest">Our Journey</h4>
              <h2 className="text-2xl md:text-3xl font-bold font-display">Timeline of Excellence</h2>
              <p className="text-gray-400 max-w-xl mx-auto lg:mx-0">From a modest beginning to a 3-acre powerhouse, explore the milestones that defined Solar Print Process.</p>
            </div>

            {/* Horizontal Timeline Slider */}
            <TimelineSlider />
          </div>
        </div>
      </div>
    </section>

    {/* Final Info */}
    <AnimatedSection className="py-24 bg-[#fbfbfb]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
             <div className="w-16 h-16 bg-[#f6b914]/10 flex items-center justify-center rounded-3xl text-[#f6b914]">
                <Phone size={32} />
             </div>
             <h4 className="text-xl font-bold font-display">Telephone</h4>
             <p className="text-gray-500 font-medium">+91 9871713676</p>
          </div>
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
             <div className="w-16 h-16 bg-[#f6b914]/10 flex items-center justify-center rounded-3xl text-[#f6b914]">
                <Mail size={32} />
             </div>
             <h4 className="text-xl font-bold font-display">Email</h4>
             <p className="text-gray-500 font-medium">info@spppl.in</p>
          </div>
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
             <div className="w-16 h-16 bg-[#f6b914]/10 flex items-center justify-center rounded-3xl text-[#f6b914]">
                <MapPin size={32} />
             </div>
             <h4 className="text-xl font-bold font-display">Address</h4>
             <p className="text-gray-500 font-medium whitespace-pre-line text-sm">C 10, Sector 85, Noida,{"\n"}Uttar Pradesh 201305</p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  </motion.div>
);

const OrderModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#121212]/80 backdrop-blur-md" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="relative bg-white w-full max-w-sm rounded-[2rem] overflow-hidden"
        >
          <div className="absolute top-6 right-6 z-10">
             <button 
              onClick={onClose}
              className="w-8 h-8 bg-[#fbfbfb] rounded-full flex items-center justify-center hover:bg-[#f6b914] hover:text-white transition-all shadow-sm"
             >
                <X size={16} />
             </button>
          </div>
          <div className="max-h-[90vh] overflow-y-auto">
             <QuoteForm />
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const QuoteForm = ({ theme = 'white' }: { theme?: 'white' | 'beige' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    quantity: '1000',
    length: '',
    width: '',
    height: '',
    unit: 'in',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote Request:', formData);
    alert('Thank you! Your quote request for custom packaging has been received.');
    setFormData({
      name: '', phone: '', email: '', quantity: '1000',
      length: '', width: '', height: '', unit: 'in', details: ''
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`${theme === 'white' ? 'bg-white' : 'bg-[#f0ece4]'} p-6 md:p-8 shadow-2xl border border-gray-100 rounded-none w-full max-w-xl mx-auto lg:ml-auto relative z-10`}
    >
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-[#8b613c] mb-1 tracking-tight">Get A Quote</h3>
        <p className="text-gray-500 text-[10px] font-medium leading-relaxed uppercase tracking-widest">
          Personalized premium packaging services
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
             <label className="text-[11px] font-bold text-[#121212] tracking-tight pl-1">Name <span className="text-red-500">*</span></label>
             <div className="relative">
               <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
               <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter Name" 
                className="w-full bg-white border border-gray-300 rounded-none pl-9 pr-4 py-3 text-xs font-medium focus:outline-none focus:border-[#f6b914] transition-all" 
               />
             </div>
          </div>
          <div className="space-y-1.5">
             <label className="text-[11px] font-bold text-[#121212] tracking-tight pl-1">Phone <span className="text-red-500">*</span></label>
             <div className="flex items-center bg-white border border-gray-300 rounded-none px-4 py-3 group focus-within:border-[#f6b914]">
                <span className="flex items-center text-xs mr-3 border-r pr-3 border-gray-100 py-1 font-bold text-gray-500">
                   <img src="https://flagcdn.com/w20/in.png" className="w-4 mr-2" alt="IN" />
                   +91
                </span>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Phone Number" 
                  className="w-full bg-transparent text-xs font-medium focus:outline-none" 
                />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
             <label className="text-[11px] font-bold text-[#121212] tracking-tight pl-1">Email <span className="text-red-500">*</span></label>
             <div className="relative">
               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
               <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter Email" 
                className="w-full bg-white border border-gray-300 rounded-none pl-9 pr-4 py-3 text-xs font-medium focus:outline-none focus:border-[#f6b914] transition-all" 
               />
             </div>
          </div>
          <div className="space-y-1.5">
             <label className="text-[11px] font-bold text-[#121212] tracking-tight pl-1">Quantity <span className="text-red-500">*</span></label>
             <div className="relative">
                <select 
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="w-full bg-white border border-gray-300 rounded-none px-4 py-3 text-xs font-medium focus:outline-none transition-all appearance-none cursor-pointer"
                >
                   <option>1000</option>
                   <option>2500</option>
                   <option>5000</option>
                   <option>10000+</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <div className="space-y-1">
             <label className="text-[10px] font-bold text-[#121212] tracking-tight pl-1">Length <span className="text-red-500">*</span></label>
             <input 
              type="text" 
              required
              value={formData.length}
              onChange={(e) => setFormData({...formData, length: e.target.value})}
              placeholder="Length" 
              className="w-full bg-white border border-gray-300 rounded-none px-3 py-2.5 text-[10px] font-medium focus:outline-none" 
             />
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold text-[#121212] tracking-tight pl-1">Width <span className="text-red-500">*</span></label>
             <input 
              type="text" 
              required
              value={formData.width}
              onChange={(e) => setFormData({...formData, width: e.target.value})}
              placeholder="Width" 
              className="w-full bg-white border border-gray-300 rounded-none px-3 py-2.5 text-[10px] font-medium focus:outline-none" 
             />
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold text-[#121212] tracking-tight pl-1">Height <span className="text-red-500">*</span></label>
             <input 
              type="text" 
              required
              value={formData.height}
              onChange={(e) => setFormData({...formData, height: e.target.value})}
              placeholder="Height" 
              className="w-full bg-white border border-gray-300 rounded-none px-3 py-2.5 text-[10px] font-medium focus:outline-none" 
             />
          </div>
          <div className="space-y-1">
             <label className="text-[10px] font-bold text-[#121212] tracking-tight pl-1">Unit <span className="text-red-500">*</span></label>
             <div className="relative">
                <select 
                  value={formData.unit}
                  onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  className="w-full bg-white border border-gray-300 rounded-none px-2 py-2.5 text-[10px] font-medium focus:outline-none appearance-none cursor-pointer"
                >
                   <option>in</option>
                   <option>cm</option>
                   <option>mm</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-[8px]">▼</div>
             </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-[#121212] tracking-tight pl-1">Write Your Product Details</label>
          <textarea 
            rows={3} 
            value={formData.details}
            onChange={(e) => setFormData({...formData, details: e.target.value})}
            placeholder="Describe your product specifications (material, finish, logo colors...)" 
            className="w-full bg-white border border-gray-300 rounded-none px-4 py-3 text-xs font-medium focus:outline-none transition-all resize-none shadow-inner"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <button type="button" className="bg-[#666] text-white py-4 rounded-none text-[11px] font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-gray-700 transition-colors">
            <Upload size={16} />
            <span>Upload File</span>
          </button>
          <button type="submit" className="bg-[#c29a6b] text-white py-4 rounded-none text-[11px] font-bold uppercase tracking-widest hover:bg-[#b08b5f] transition-colors shadow-sm">
            Get Your Quote
          </button>
        </div>
        
        <div className="text-center pt-2">
          <p className="text-[10px] text-[#8b613c] font-black tracking-wide flex items-center justify-center space-x-2">
             <span className="w-4 h-4 flex items-center justify-center border border-[#f6b914] text-[#f6b914] rounded-full text-[8px] font-black" title="info">i</span>
             <span>Supported formats: (.pdf, .jpg, .png)</span>
          </p>
          <p className="text-[11px] text-gray-500 font-medium mt-4">Ready to design your box? Let's use our available <span className="text-[#c29a6b] cursor-pointer hover:underline font-black">Dieline Templates</span>?</p>
        </div>
      </form>
    </motion.div>
  );
};

const Hero = ({ setPage }: { setPage: (p: string) => void }) => {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] py-12 lg:py-20 flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 text-[#f6b914]">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://static.wixstatic.com/media/895e2c_75c55aba28a9490eba3a333da2bd2e87~mv2.jpg"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4] grayscale-[0.3]"
        >
          <source src="https://video.wixstatic.com/video/895e2c_786c3c9b5c764342b4f49ea639f8b2ef/1080p/mp4/file.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/80 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-4 text-center lg:text-left">
            <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-xs lg:text-sm">Solar Print Process Pvt Ltd</h4>
            <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white leading-[1.1] font-display">
              Premium Packaging <span className="text-[#f6b914]">Masters</span>
            </h1>
            <p className="text-gray-300 text-base max-w-xl leading-relaxed mx-auto lg:mx-0">
              India's leading offset printing company since 1975. Providing expert and on-time services to FMCG, beauty, pharmaceuticals, and automotive industries.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-center lg:justify-start">
            <button 
              onClick={() => setPage('projects')}
              className="bg-[#f6b914] text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold flex items-center space-x-2 hover:scale-105 transition-transform shadow-lg shadow-[#f6b914]/20 text-[10px] md:text-xs tracking-widest"
            >
              <span>EXPLORE PORTFOLIO</span>
              <ArrowRightCircle size={18} />
            </button>
            <div onClick={() => setPage('about')} className="flex items-center space-x-4 cursor-pointer group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center text-white group-hover:bg-[#f6b914] transition-colors shadow-md backdrop-blur-sm">
                <Play size={18} fill="currentColor" />
              </div>
              <span className="font-bold text-white group-hover:text-[#f6b914] transition-colors text-[10px] md:text-xs uppercase tracking-widest">About Our Process</span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5 relative">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
};

const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.section
    initial={{ opacity: 0, y: 100, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ 
      duration: 1.2, 
      delay, 
      ease: [0.16, 1, 0.3, 1] 
    }}
    className={className}
  >
    {children}
  </motion.section>
);

const ThreeDCard = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void, key?: any }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setRotate({ x: 0, y: 0 });
      }}
      onClick={onClick}
      animate={{
        rotateX: isHovered ? rotate.x : 0,
        rotateY: isHovered ? rotate.y : 0,
        scale: isHovered ? 1.05 : 1,
        z: isHovered ? 50 : 0
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      style={{ perspective: 1200, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TimelineSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const items = [
    {
      year: "1975",
      title: "Solar's Beginning",
      desc: "Solar's journey began in 1975 under the vision of its founder, Late Shri Prem Prakash Khurana, embarking on a path of growth and excellence."
    },
    {
      year: "2008",
      title: "Printing Unit Expansion",
      desc: "The first 4-colour machine was purchased from Miller, Germany, followed by the first fully computer-controlled 5-colour machine in India, which was acquired from Komori, Japan."
    },
    {
      year: "2009",
      title: "CTP Introduction",
      desc: "Introduction of an in-house set-up for the processing of printing plates, commonly known as CTP (Computer-to-Plate)."
    },
    {
      year: "2010",
      title: "Print On Demand",
      desc: "Brought in an advanced Indigo Digital Press to meet the increasing need for Print-on-Demand services, offering adaptable and efficient solutions."
    },
    {
      year: "2015",
      title: "Packaging Unit",
      desc: "Introduced advanced automated machines for making rigid boxes, setting new standards for manufacturing quality and precision."
    },
    {
      year: "2017",
      title: "New 3-Acre Facility",
      desc: "Transitioned to a state-of-the-art facility spanning 3 acres and encompassing 200,000 square feet of workspace area."
    },
    {
      year: "2021",
      title: "Packaging Division",
      desc: "Launched Mainline Packaging Division to serve large-scale corporate needs with specialized in-house packaging solutions."
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth / (window.innerWidth < 768 ? 1 : 2);
      scrollRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  }, [currentIndex]);

  return (
    <div className="relative group w-full" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div 
        ref={scrollRef}
        className="flex overflow-hidden gap-4 md:gap-8 snap-x no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0"
      >
        {items.map((item, idx) => (
          <motion.div 
            key={idx}
            className="flex-shrink-0 w-full md:w-1/2 lg:w-1/2 xl:w-1/2 snap-center"
          >
            <div className={`space-y-6 p-6 md:p-10 bg-white/5 rounded-[2.5rem] border transition-all h-full flex flex-col ${currentIndex === idx ? "border-[#f6b914]/50 shadow-xl" : "border-white/10"}`}>
              <div className="text-6xl md:text-7xl font-bold text-[#f6b914] font-display">{item.year}</div>
              <div className="space-y-4 flex-grow">
                <h4 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tight">{item.title}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-12 -left-4 md:-left-8 right-auto md:right-auto z-20 flex flex-col gap-4">
        <button 
          onClick={handlePrev}
          className="w-12 h-12 rounded-full bg-[#f6b914] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="absolute top-1/2 -translate-y-12 left-auto md:left-auto -right-4 md:-right-8 z-20 flex flex-col gap-4">
        <button 
          onClick={handleNext}
          className="w-12 h-12 rounded-full bg-[#f6b914] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

const VisionMission = () => (
  <AnimatedSection className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-20 text-center lg:text-left">
        <div className="space-y-6">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Since 1975</h4>
          <h2 className="text-xl md:text-3xl font-bold text-[#121212] leading-tight">A Legacy of Process-Driven Printing</h2>
          <p className="text-gray-500 text-xs md:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Solar Print Process operates on a 3-acre campus featuring over 200,000 square feet of workspace. Our footprints span across Indian metros with offices in New Delhi, Mumbai, Kolkata, and Hyderabad.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#f6b914]/10 p-6 md:p-8 rounded-xl md:rounded-3xl text-center">
            <h3 className="text-xl md:text-3xl font-bold text-[#121212]">3 Acres</h3>
            <p className="text-[8px] md:text-xs font-bold uppercase text-[#f6b914] tracking-widest mt-1">Main Facility</p>
          </div>
          <div className="bg-[#121212] p-6 md:p-8 rounded-xl md:rounded-3xl text-center text-white">
            <h3 className="text-xl md:text-3xl font-bold">200k+</h3>
            <p className="text-[8px] md:text-xs font-bold uppercase text-[#f6b914] tracking-widest mt-1">Sq Ft Workspace</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          { 
            title: "Our Vision", 
            text: "Innovation in every fold, excellence in every print. We aim to define industry standards.", 
            icon: <Eye className="text-white" size={24} />
          },
          { 
            title: "Our Mission", 
            text: "Providing reliable, high-quality production solutions that empower brands to stand out.", 
            icon: <Target className="text-white" size={24} />
          },
          { 
            title: "Global Standards", 
            text: "Meeting Indian and global compliance for export with dedicated quality control systems.", 
            icon: <CheckCircle2 className="text-white" size={24} />
          },
          { 
            title: "Sustainability", 
            text: "Eco-friendly options like recycled board and water-based coatings without quality compromise.", 
            icon: <Leaf className="text-white" size={24} />
          },
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="p-5 md:p-8 rounded-2xl border border-gray-100 hover:border-[#f6b914]/30 hover:shadow-xl transition-all group"
          >
            <div className="w-10 h-10 md:w-14 md:h-14 bg-[#f6b914] rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
              <div className="md:hidden">
                {React.cloneElement(item.icon as React.ReactElement, { size: 18 })}
              </div>
              <div className="hidden md:block">
                {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
              </div>
            </div>
            <h3 className="text-base md:text-xl font-bold text-[#121212] mb-2 md:mb-4">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed text-[11px] md:text-sm">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

const Stats = () => (
  <AnimatedSection className="py-20 bg-[#fbfbfb]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
        {[
          { label: "Experience", value: "23", suffix: "" },
          { label: "Customer Rate", value: "5.8", suffix: "+" },
          { label: "Project Done", value: "6.1", suffix: "k+" },
          { label: "Team Expert", value: "200", suffix: "+" },
        ].map((stat, idx) => (
          <div key={idx} className="space-y-1">
             <h2 className="text-3xl md:text-5xl font-bold text-[#121212]">
              <span className="text-[#f6b914]">
                {stat.value}
              </span>
              {stat.suffix}
            </h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] md:text-xs">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

const ServicesSection = ({ setPage }: { setPage: (p: string) => void }) => {
  const services = [
    {
      id: "service-rigid",
      title: "Rigid Boxes",
      desc: "High-strength, premium packaging from thick cardboard. Ideal for electronics, watches, or gifts.",
      img: "https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg"
    },
    {
      id: "service-mono",
      title: "Mono Cartons",
      desc: "Pharmaceutical and cosmetic boxes with specialized info like Braille and tamper-evident seals.",
      img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg"
    },
    {
      id: "service-cosmetic",
      title: "Beauty & Skincare",
      desc: "Durable, high-quality packaging for premium skincare and cosmetic brands with custom finishes.",
      img: "https://static.wixstatic.com/media/7fa905_3e6d7a4779864489b56b4c1855af3531~mv2.png"
    },
    {
      id: "service-food",
      title: "Food Packaging",
      desc: "FDA-compliant, hygienic, and aesthetically pleasing packaging solutions for the food and beverage industry.",
      img: "https://static.wixstatic.com/media/895e2c_a61d60dee25d4007b06ae9155af432a2~mv2.webp"
    },
    {
      id: "service-perfume",
      title: "Perfume Packaging",
      desc: "Luxury presentation for fragrances. Custom designed boxes that reflect the prestige of your brand.",
      img: "https://solarprint.com/products/perfume-box/almudaires.jpeg"
    },
    {
      id: "service-commercial",
      title: "COMMERCIAL PRINTING",
      desc: "High-volume, high-quality printing for brochures, catalogs, and marketing collateral.",
      img: "https://static.wixstatic.com/media/895e2c_df1ccb10ef894738b00c7603b847278d~mv2.webp"
    },
    {
      id: "service-display",
      title: "3D DISPLAY UNITS",
      desc: "Eye-catching point-of-sale display units that drive sales and enhance brand visibility in retail environments.",
      img: "https://static.wixstatic.com/media/895e2c_a0fc695fb6b74aa1a40665edf4c6fa02~mv2.gif"
    },
    {
      id: "service-business-kits",
      title: "Business Kits Printing",
      desc: "Complete corporate identity kits including presentation folders, diaries, and branded accessories.",
      img: "https://static.wixstatic.com/media/895e2c_282ecba4872a47faa21e29fe598f7f42~mv2.webp"
    },
    {
      id: "service-stationery",
      title: "Stationery Printing",
      desc: "Premium letterheads, envelopes, and business cards that convey professionalism and brand excellence.",
      img: "https://static.wixstatic.com/media/895e2c_14645d68106148ab86aab772e6e8ba80~mv2.webp"
    }
  ];

  return (
    <AnimatedSection className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 md:mb-20 rounded-2xl md:rounded-[3rem] overflow-hidden h-[25vh] md:h-[40vh] relative group">
           <img 
            src="https://static.wixstatic.com/media/895e2c_df1ccb10ef894738b00c7603b847278d~mv2.webp" 
            alt="Services Banner" 
            className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-[#121212]/20 to-transparent flex flex-col justify-end p-6 md:p-12 text-center md:text-left">
              <h2 className="text-xl md:text-5xl font-bold text-white font-display leading-tight">Specialized <span className="text-[#f6b914]">Packaging</span></h2>
           </div>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16 space-y-3 md:space-y-4">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px]">Excellence In Printing</h4>
          <h2 className="text-2xl md:text-3xl font-bold text-[#121212] leading-tight">Packaging That India Trusts</h2>
          <p className="text-gray-500 text-xs md:text-base">Established in 1975, Solar Print Process is a legacy printing firm providing luxury packaging manufacturer services across major Indian metros.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              onClick={() => setPage(service.id)}
              className="bg-[#f9f9f9] rounded-2xl md:rounded-3xl overflow-hidden group hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="h-80 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  loading="lazy"
                  width="400"
                  height="320"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex items-end">
                   <h3 className="text-xl font-bold text-white font-display">{service.title}</h3>
                </div>
              </div>
              <div className="p-6 md:p-8 space-y-4">
                <h3 className="text-lg font-bold text-[#121212] tracking-tight">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-xs md:text-sm h-16 line-clamp-3">
                  {service.desc}
                </p>
                <div className="flex justify-between items-center bg-white p-3 md:p-4 rounded-2xl shadow-sm group-hover:bg-[#f6b914] group-hover:text-black transition-colors">
                  <span className="font-bold text-[10px] md:text-sm uppercase">Learn More</span>
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-[#f6b914] group-hover:bg-black rounded-full flex items-center justify-center text-white">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

const Features = () => (
  <AnimatedSection className="py-24 bg-[#121212] text-white">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
      <div className="space-y-8 text-center lg:text-left">
          <h2 className="text-xl md:text-2xl font-bold leading-tight font-display text-white">Why Choose Us?</h2>
        <p className="text-gray-400 text-sm md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
          Everything is manufactured at our Noida plant—no middlemen. As a leading premium offset printing company, we offer direct factory pricing on all orders.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6 text-left">
          {[
            { title: "Premium Quality Finishing", desc: "Gold standard for luxury with high-density board.", icon: <CheckCircle2 className="text-[#f6b914]" /> },
            { title: "24/7 Support & Consulting", desc: "Expert on-time services to industries globally.", icon: <Clock className="text-[#f6b914]" /> },
            { title: "Eco Friendly Materials", desc: "Recyclable and biodegradable packaging solutions.", icon: <Leaf className="text-[#f6b914]" /> },
          ].map((feat, idx) => (
            <div key={idx} className="flex space-x-6 items-start">
              <div className="mt-1 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                {feat.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-base md:text-lg font-bold">{feat.title}</h4>
                <p className="text-gray-400 text-xs md:text-sm">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative group mt-10 lg:mt-0">
        <div className="absolute -inset-4 bg-[#f6b914]/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
        <div className="relative z-10 w-full aspect-video rounded-3xl shadow-2xl overflow-hidden bg-[#121212]">
           <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
          >
            <source src="https://video.wixstatic.com/video/895e2c_6eb898c92ef04b80935b2681db96ed36/1080p/mp4/file.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  </AnimatedSection>
);

const BlogSection = () => (
  <AnimatedSection className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-6 text-center md:text-left">
        <div className="space-y-4">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px] underline decoration-2 underline-offset-8">Insight & Blogs</h4>
          <h2 className="text-2xl md:text-4xl font-bold text-[#121212]">Recent Packaging News</h2>
        </div>
        <button className="flex text-[#121212] font-bold items-center space-x-2 border-b-2 border-[#121212] pb-1 hover:text-[#f6b914] hover:border-[#f6b914] transition-all text-xs">
          <span>ALL POSTS</span>
          <ArrowRightCircle size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {[
          { 
            title: "Perfect Packaging Solutions", 
            date: "19 Mar", 
            cat: "Uncategorized", 
            img: "https://kitpro.site/kit-packega/wp-content/uploads/sites/237/2024/03/Image-1-2-1024x682.jpg" 
          },
          { 
            title: "Let's Get Packing Today", 
            date: "19 Mar", 
            cat: "Innovation", 
            img: "https://kitpro.site/kit-packega/wp-content/uploads/sites/237/2024/03/assortment-of-various-food-delivery-containers-on-2023-11-27-04-51-37-utc-1024x683.jpg" 
          },
          { 
            title: "Better Packaging Future", 
            date: "19 Mar", 
            cat: "Safety", 
            img: "https://kitpro.site/kit-packega/wp-content/uploads/sites/237/2024/03/Image-2-1024x682.jpg" 
          },
        ].map((blog, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative h-56 md:h-64 rounded-2xl md:rounded-3xl overflow-hidden mb-5 md:mb-6">
              <img 
                src={blog.img} 
                alt={blog.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-white rounded-xl py-1.5 md:py-2 px-3 md:px-4 shadow-xl flex flex-col items-center">
                <span className="text-lg md:text-xl font-bold text-[#121212] leading-none">{blog.date.split(' ')[0]}</span>
                <span className="text-[9px] md:text-[10px] font-bold text-[#f6b914] uppercase">{blog.date.split(' ')[1]}</span>
              </div>
            </div>
            <div className="space-y-2 md:space-y-3">
              <span className="text-[#f6b914] font-bold text-[10px] md:text-xs uppercase tracking-widest">{blog.cat}</span>
              <h3 className="text-xl md:text-2xl font-bold group-hover:text-[#f6b914] transition-colors">{blog.title}</h3>
              <p className="text-gray-500 text-xs md:text-sm line-clamp-2 leading-relaxed">Exploring the 2025 trends in luxury packaging and offset printing standards for global markets...</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

const ClientCarousel = () => {
  const logos = [
    "https://static.wixstatic.com/media/7fa905_846419e680834221935f67e6b90165f2~mv2.png",
    "https://static.wixstatic.com/media/7fa905_daf29da24fea47d6accd4cb9186f1084~mv2.png",
    "https://static.wixstatic.com/media/7fa905_dbc21213a18f4098b11fcdb629f18648~mv2.png",
    "https://static.wixstatic.com/media/7fa905_39974beae10b409da01fc74bf91dd67e~mv2.png",
    "https://static.wixstatic.com/media/7fa905_29312c6b31c1473fa60176e66817cb0f~mv2.png",
    "https://static.wixstatic.com/media/7fa905_a0bcd9046aeb422294c5ea8fa0b15bbe~mv2.png",
    "https://static.wixstatic.com/media/7fa905_65e387924fff43f98ac1ef17976f2dd3~mv2.png",
    "https://static.wixstatic.com/media/7fa905_7f6875561a954fdf98a67d1ccc545d9e~mv2.png",
    "https://static.wixstatic.com/media/7fa905_b3830a0ac1bd4472a79c6d4aeb466e18~mv2.png",
    "https://static.wixstatic.com/media/7fa905_2bfb5156cd1742c187db310430a470d8~mv2.png",
    "https://static.wixstatic.com/media/7fa905_c257717dbd0044e5b535b3353101a1c8~mv2.png"
  ];

  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 5) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
        } else {
          carouselRef.current.scrollBy({ left: 1, behavior: 'auto' });
        }
      }
    }, 25); // Smooth continuous scroll

    return () => clearInterval(interval);
  }, [isPaused]);

  const scrollManual = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 400;
      carouselRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <div 
      className="bg-[#f5f5f5] py-2 relative group border-t-2 border-[#f6b914]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="w-full relative px-6 md:px-12">
        <div className="relative flex items-center">
          {/* Side Arrows */}
          <button 
            onClick={() => scrollManual('left')}
            className="absolute -left-2 lg:-left-6 z-20 w-8 h-8 bg-white rounded-full border border-gray-100 flex items-center justify-center text-[#121212] hover:bg-[#f6b914] hover:text-white transition-all shadow-md active:scale-90"
          >
            <ChevronLeft size={14} />
          </button>
          
          <button 
            onClick={() => scrollManual('right')}
            className="absolute -right-2 lg:-right-6 z-20 w-8 h-8 bg-white rounded-full border border-gray-100 flex items-center justify-center text-[#121212] hover:bg-[#f6b914] hover:text-white transition-all shadow-md active:scale-90"
          >
            <ChevronRight size={14} />
          </button>

          <div 
            ref={carouselRef}
            className="flex items-center space-x-12 lg:space-x-16 overflow-x-auto no-scrollbar py-4 px-2"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none'
            }}
          >
            {[...logos, ...logos, ...logos].map((logo, idx) => (
              <div key={idx} className="flex-shrink-0 flex items-center justify-center h-12 md:h-20 w-auto">
                <img 
                  src={logo} 
                  alt={`Client Logo ${idx + 1}`} 
                  className="h-full w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  );
};

const ContactUsPage = () => {
  const branches = [
    {
      city: "DELHI",
      call: "+91 8800996113",
      address: "426, 3rd Floor, DLF Emporio, Nelson Mandela Road, Vasant Kunj, New Delhi - 110070"
    },
    {
      city: "NOIDA",
      call: "+91 9871713676",
      address: "C 10, Sector 85, Noida, Uttar Pradesh 201305"
    },
    {
      city: "MUMBAI",
      call: "+91 9920065371",
      address: "Dresswala House, 72 Shaheed Bhagat Singh, 2nd Floor, Mumbai, Maharashtra - 400023"
    },
    {
      city: "KOLKATA",
      call: "+91 9830470307",
      address: "8B, Alipore Park Tower, Alipore Road Near Kothari Hospital, Kolkata - 700027"
    },
    {
      city: "HYDERABAD",
      call: "+91 8885048484",
      address: "H.No:8-2-601/P/14/B, Road No. 10, Banjara Hills, Hyderabad - 500034"
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white min-h-screen">
      {/* Contact Hero */}
      <section className="bg-[#121212] py-24 md:py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://static.wixstatic.com/media/895e2c_5c32d429475845f08c9548229e5572ef~mv2.jpg" 
            className="w-full h-full object-cover filter brightness-[0.3] grayscale-[0.2]"
            alt="Contact Hero"
          />
        </div>
        <div className="absolute inset-0 opacity-20 z-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#f6b914] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f6b914] rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4 md:space-y-6">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[10px] md:text-sm"
          >
            Get In Touch
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-6xl font-bold text-white font-display"
          >
            Contact <span className="text-[#f6b914]">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm md:text-2xl font-medium max-w-2xl mx-auto"
          >
            Connect with India's leading premium packaging specialists today.
          </motion.p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-16">
          {/* Quick Contact Cards */}
          <div className="lg:col-span-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-[#fbfbfb] p-8 md:p-12 rounded-2xl md:rounded-[3.5rem] border border-gray-100 flex flex-col items-center text-center space-y-4 md:space-y-6 group hover:border-[#f6b914]/30 transition-all shadow-sm">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-[#f6b914]/10 flex items-center justify-center rounded-xl md:rounded-[2rem] text-[#f6b914] group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-inner">
                <PhoneCall className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold uppercase tracking-widest text-[9px] text-[#f6b914]">Direct Line</h4>
                <p className="text-xl md:text-3xl font-bold text-[#121212] font-display">+91 9871713676</p>
                <p className="text-gray-500 text-[9px] md:text-sm">Mon-Fri: 10:00 - 19:00 IST</p>
              </div>
            </div>

            <div className="bg-[#fbfbfb] p-8 md:p-12 rounded-2xl md:rounded-[3.5rem] border border-gray-100 flex flex-col items-center text-center space-y-4 md:space-y-6 group hover:border-[#f6b914]/30 transition-all shadow-sm">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-[#f6b914]/10 flex items-center justify-center rounded-xl md:rounded-[2rem] text-[#f6b914] group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-inner">
                <Mail className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold uppercase tracking-widest text-[9px] text-[#f6b914]">Email Support</h4>
                <p className="text-xl md:text-3xl font-bold text-[#121212] font-display">info@spppl.in</p>
                <p className="text-gray-500 text-[9px] md:text-sm">Response within 2-4 hours</p>
              </div>
            </div>

            <div className="bg-[#fbfbfb] p-8 md:p-12 rounded-2xl md:rounded-[3.5rem] border border-gray-100 flex flex-col items-center text-center space-y-4 md:space-y-6 group hover:border-[#f6b914]/30 transition-all shadow-sm">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-[#f6b914]/10 flex items-center justify-center rounded-xl md:rounded-[2rem] text-[#f6b914] group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-inner">
                <Building className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold uppercase tracking-widest text-[9px] text-[#f6b914]">Main HQ</h4>
                <p className="text-xl md:text-3xl font-bold text-[#121212] font-display">Noida, NCR</p>
                <p className="text-gray-500 text-[9px] md:text-sm">3 Acre Production Campus</p>
              </div>
            </div>
          </div>

          {/* Form & Map */}
          <div className="lg:col-span-12 grid lg:grid-cols-2 gap-8 md:gap-16 items-start mt-8 md:mt-12 bg-[#fbfbfb] p-6 md:p-16 rounded-2xl md:rounded-[4rem] border border-gray-50">
            <div className="space-y-6 md:space-y-10">
              <div className="space-y-3">
                <h2 className="text-2xl md:text-4xl font-bold text-[#121212] font-display">Start Your <span className="text-[#f6b914]">Project</span></h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">Fill out the form below and our production consultants will get back to you with structural options and pricing within 30 minutes.</p>
              </div>
              <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#121212] ml-1">Full Name</label>
                    <input type="text" placeholder="Your name" className="w-full bg-white border border-gray-100 rounded-lg md:rounded-2xl py-3 md:py-5 px-4 md:px-6 focus:ring-4 focus:ring-[#f6b914]/10 focus:border-[#f6b914] transition-all outline-none shadow-sm text-xs md:text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#121212] ml-1">Email Address</label>
                    <input type="email" placeholder="email@address.com" className="w-full bg-white border border-gray-100 rounded-lg md:rounded-2xl py-3 md:py-5 px-4 md:px-6 focus:ring-4 focus:ring-[#f6b914]/10 focus:border-[#f6b914] transition-all outline-none shadow-sm text-xs md:text-sm" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#121212] ml-1">Company Name</label>
                    <input type="text" placeholder="Brand / Business" className="w-full bg-white border border-gray-100 rounded-lg md:rounded-2xl py-3 md:py-5 px-4 md:px-6 focus:ring-4 focus:ring-[#f6b914]/10 focus:border-[#f6b914] transition-all outline-none shadow-sm text-xs md:text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#121212] ml-1">Packaging Type</label>
                    <select className="w-full bg-white border border-gray-100 rounded-lg md:rounded-2xl py-3 md:py-5 px-4 md:px-6 focus:ring-4 focus:ring-[#f6b914]/10 focus:border-[#f6b914] transition-all outline-none shadow-sm appearance-none text-xs md:text-sm">
                      <option>Rigid Boxes</option>
                      <option>Mono Cartons</option>
                      <option>Luxury Gifts</option>
                      <option>Commercial Books</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-[#121212] ml-1">Message</label>
                  <textarea rows={4} placeholder="Describe your requirement..." className="w-full bg-white border border-gray-100 rounded-lg md:rounded-2xl py-3 md:py-6 px-4 md:px-6 focus:ring-4 focus:ring-[#f6b914]/10 focus:border-[#f6b914] transition-all outline-none shadow-sm resize-none text-xs md:text-sm"></textarea>
                </div>
                <button className="w-full bg-[#121212] text-white py-4 md:py-6 rounded-lg md:rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-[#f6b914] transition-all shadow-xl active:scale-[0.98] text-[9px] md:text-sm">
                  SEND INQUIRY NOW
                </button>
              </form>
            </div>

            <div className="space-y-8 h-full">
              <div className="bg-[#121212] rounded-2xl md:rounded-[3.5rem] p-6 md:p-10 text-white h-full flex flex-col justify-between overflow-hidden relative shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#f6b914]/10 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="space-y-6 md:space-y-12 relative z-10">
                   <div className="space-y-3 md:space-y-6">
                      <div className="inline-block bg-[#f6b914] text-black text-[8px] md:text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Primary Production Facility</div>
                      <h3 className="text-xl md:text-4xl font-bold font-display leading-tight">Visit Our <br className="hidden md:block" /><span className="md:inline">Noida Factory</span></h3>
                   </div>
                   
                   <div className="space-y-4 md:space-y-8">
                     <div className="flex items-start space-x-4 md:space-x-6">
                       <div className="w-8 h-8 md:w-12 md:h-12 bg-white/10 rounded-lg md:rounded-2xl flex items-center justify-center shrink-0">
                          <MapPin className="text-[#f6b914]" size={16} />
                       </div>
                       <div>
                          <p className="text-gray-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-1">Campus Address</p>
                          <p className="text-xs md:text-xl font-medium leading-relaxed">C 10, Sector 85, Noida, UP 201305</p>
                       </div>
                     </div>
                     
                     <div className="flex items-start space-x-4 md:space-x-6">
                       <div className="w-8 h-8 md:w-12 md:h-12 bg-white/10 rounded-lg md:rounded-2xl flex items-center justify-center shrink-0">
                          <Phone className="text-[#f6b914]" size={16} />
                       </div>
                       <div>
                          <p className="text-gray-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-1">Production Desk</p>
                          <p className="text-xs md:text-xl font-medium">+91 9871713676</p>
                       </div>
                     </div>
                   </div>
                </div>

                <div className="mt-4 md:mt-12 rounded-xl md:rounded-[2.5rem] overflow-hidden border border-white/10 h-40 md:h-80 relative group shadow-2xl">
                   <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.518617300762!2d77.4026362!3d28.5241031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce86f8a4f6cf7%3A0xc34a1656f5bc2f7e!2sSOLAR%20PRINT%20PROCESS%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1714976000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps - Solar Print Process"
                   ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-end mb-12 md:mb-20">
            <div className="space-y-4 md:space-y-6">
              <h4 className="text-[#f6b914] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">Our Pan-India Network</h4>
              <h2 className="text-2xl md:text-6xl font-bold text-[#121212] leading-tight font-display">Regional <span className="text-[#f6b914]">Offices</span></h2>
            </div>
            <p className="text-gray-500 text-sm md:text-lg font-medium leading-relaxed">With strategic presence in every major trade hub, we ensure direct coordination and swift logistics across the Indian subcontinent.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {branches.filter(b => b.city !== 'NOIDA').map((branch, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#fbfbfb] p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-gray-100 space-y-6 md:space-y-8 hover:shadow-2xl hover:scale-[1.02] hover:border-[#f6b914]/20 transition-all group"
              >
                <div className="flex justify-between items-center">
                   <h3 className="font-bold text-[#121212] tracking-widest text-base md:text-lg">{branch.city}</h3>
                   <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center text-[#f6b914] group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-sm">
                      <ArrowUp className="rotate-45" size={18} />
                   </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Connect</p>
                    <p className="font-bold text-[#121212] text-lg md:text-xl font-display">{branch.call}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Office</p>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-medium">{branch.address}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const RigidBoxesPage = ({ setPage, onOpenOrder, onProductClick }: { setPage: (p: string) => void, onOpenOrder: () => void, onProductClick: (p: any) => void }) => {
  const products = [
    {
      title: "Book Fold Hinged Rigid Box",
      img: "https://solarprint.com/products/rigid-box/book-fold-hinged-rigid-box-packaging.jpg",
      material: "Rigid Board + Print Wrap",
      style: "Book Fold Hinged",
      use: "Promo + Healthcare Pack",
      finish: "Matte + CMYK Print",
      rating: 4.8,
      reviews: 36
    },
    {
      title: "Drawer Slider Rigid Box",
      img: "https://solarprint.com/products/rigid-box/drawer-slider-rigid-boxes.jpg",
      material: "Rigid Board + Print Wrap",
      style: "Drawer / Slider Box",
      use: "Gift + Spray Packaging",
      finish: "Matte + Window Cutout",
      rating: 4.7,
      reviews: 32
    },
    {
      title: "Magnetic Closure Luxury Box",
      img: "https://solarprint.com/products/rigid-box/magnetic-closure-luxury-boxes.jpg",
      material: "Rigid Board + Premium Wrap",
      style: "Magnetic Closure Box",
      use: "Liquor + Gift Packaging",
      finish: "Matte + Gold Foil",
      rating: 4.9,
      reviews: 44
    },
    {
      title: "Premium Gift Presentation Box",
      img: "https://solarprint.com/products/rigid-box/premium-gift-presentation-box.jpg",
      material: "Rigid Board + Soft Wrap",
      style: "Magnetic Gift Box",
      use: "Corporate + Luxury Gifts",
      finish: "Matte + Foil Print",
      rating: 4.8,
      reviews: 39
    },
    {
      title: "Cosmetic Product Rigid Box",
      img: "https://solarprint.com/products/rigid-box/cosmetic-herbal-product-box.jpg",
      material: "Rigid Board + Print Wrap",
      style: "Product Display Box",
      use: "Cosmetic + Herbal Pack",
      finish: "Matte + UV Print",
      rating: 4.7,
      reviews: 34
    },
    {
      title: "Premium Drawer Gift Box",
      img: "https://solarprint.com/products/rigid-box/premium-drawer-gift-box.jpg",
      material: "Rigid Board + Soft Wrap",
      style: "Drawer Slide Box",
      use: "Beauty + Gift Pack",
      finish: "Matte + Foil Print",
      rating: 4.9,
      reviews: 42
    }
  ];

  const industries = [
    { name: "FMCG", icon: <ShoppingBag size={20} /> },
    { name: "Pharma", icon: <PlusSquare size={20} /> },
    { name: "Beauty & Skincare", icon: <Sparkles size={20} /> },
    { name: "Food & Beverages", icon: <UtensilsCrossed size={20} /> },
    { name: "IT & Electronics", icon: <Smartphone size={20} /> },
    { name: "Automotive", icon: <Car size={20} /> },
    { name: "Banking", icon: <Landmark size={20} /> },
    { name: "Telecom", icon: <Radio size={20} /> },
    { name: "Education", icon: <GraduationCap size={20} /> },
    { name: "Hospitality", icon: <Bed size={20} /> },
    { name: "Jewellery & Fashion", icon: <Diamond size={20} /> },
    { name: "Spirits & Liquor", icon: <GlassWater size={20} /> },
    { name: "Real Estate", icon: <Home size={20} /> },
    { name: "Ecommerce", icon: <ShoppingCart size={20} /> },
    { name: "Luxury Products", icon: <Gem size={20} /> },
    { name: "Gifting", icon: <Gift size={20} /> }
  ];

  const whyChoose = [
    {
      id: "01",
      title: "Direct Manufacturer - Zero Middlemen",
      desc: "You deal directly with the factory. No broker, no reseller. This means 20-35% lower cost and full accountability on every order."
    },
    {
      id: "02",
      title: "50 Years of Proven Production",
      desc: "Since 1975. We have delivered packaging for Fortune 500 companies. Quality processes tested and refined over decades."
    },
    {
      id: "03",
      title: "200,000 Sq Ft - Everything In-House",
      desc: "Design, Print, Cut, Finish, QC, Dispatch - all under one roof. No outsourcing. No delays. No surprises."
    },
    {
      id: "04",
      title: "Quote in 2 Hours. Sample in 3 Days.",
      desc: "WhatsApp or call with your requirement. Detailed quote in 2 hours. Physical sample dispatched within 3 working days."
    }
  ];

  const faqs = [
    "How do I place an order for rigid boxes?",
    "What are rigid boxes used for?",
    "Can rigid boxes be customized?",
    "What is the price of custom rigid boxes?",
    "Can I print my logo on rigid boxes?",
    "Do rigid boxes protect products well?",
    "Can I get a sample before bulk order?",
    "What is the minimum order quantity?",
    "What printing options are available?",
    "Which rigid box styles do you make?",
    "What materials are used in rigid boxes?",
    "Why choose a rigid box manufacturer?"
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#121212] py-16 md:py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg" 
            loading="lazy"
            width="1920"
            height="1080"
            alt="Rigid box background"
            className="w-full h-full object-cover grayscale" 
          />
          <div className="absolute inset-0 bg-[#121212]/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4 md:space-y-6">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[10px]">Premium Packaging</h4>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-display">Rigid <span className="text-[#f6b914]">Boxes</span></h1>
          <p className="text-gray-400 text-sm md:text-lg font-medium max-w-2xl mx-auto">Luxury presentation for elite brands. 50+ years of direct manufacturing excellence.</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 md:mt-8">
            <button onClick={onOpenOrder} className="bg-[#f6b914] text-black px-6 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-transform text-[10px] md:text-sm">Get a Quote</button>
            <button className="bg-white/10 text-white backdrop-blur-md px-6 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest border border-white/20 hover:bg-white/20 transition-all text-[10px] md:text-sm">WhatsApp Us</button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#fbfbfb] rounded-2xl md:rounded-[3rem] border border-gray-100 overflow-hidden group hover:border-[#f6b914]/30 hover:shadow-2xl transition-all"
            >
              <div className="h-64 md:h-80 overflow-hidden cursor-pointer" onClick={() => onProductClick(p)}>
                <img 
                  src={p.img} 
                  alt={p.title} 
                  loading="lazy" 
                  width="300"
                  height="300"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 md:p-10 space-y-6 md:space-y-8">
                <div className="space-y-2">
                   <div className="flex justify-between items-center text-[9px] uppercase font-black text-gray-400 tracking-widest">
                      <span>{p.reviews} Reviews</span>
                      <div className="flex items-center text-[#f6b914]">
                         <Star size={10} fill="currentColor" />
                         <span className="ml-1 text-black">{p.rating}</span>
                      </div>
                   </div>
                   <h3 className="text-xl md:text-2xl font-bold text-[#121212] leading-tight cursor-pointer hover:text-[#f6b914] transition-colors" onClick={() => onProductClick(p)}>{p.title}</h3>
                   <p className="text-[#f6b914] text-[10px] font-bold uppercase tracking-widest leading-relaxed">Factory Direct Price • Bulk Orders Available</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-bold text-gray-400">Material</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.material}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-bold text-gray-400">Style</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.style}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-bold text-gray-400">Use</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.use}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-bold text-gray-400">Finish</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.finish}</p>
                   </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                   <button onClick={onOpenOrder} className="flex-1 bg-[#121212] text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#f6b914] transition-colors shadow-lg">Get Quote</button>
                   <button onClick={onOpenOrder} className="flex-1 bg-white border border-gray-100 text-[#121212] py-3 md:py-4 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gray-50 transition-colors">Request Sample</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 md:py-24 bg-[#121212] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12 md:mb-20 space-y-4 md:space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold font-display">Industries We <span className="text-[#f6b914]">Serve</span></h2>
            <p className="text-gray-400 text-xs md:text-lg">16 industries. 500+ B2B clients. Trusted packaging partner for India's biggest brands since 1975.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
             {industries.map((ind, i) => (
               <div key={i} className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl flex flex-col items-center justify-center space-y-3 md:space-y-4 hover:bg-[#f6b914] hover:text-black transition-all cursor-default group">
                  <div className="text-[#f6b914] group-hover:text-black transition-colors">{ind.icon}</div>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest leading-tight text-center">{ind.name}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-24 space-y-4">
             <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px]">The Solar Difference</h4>
             <h2 className="text-2xl md:text-3xl font-black text-[#121212]">Why Brands Choose Solar</h2>
             <p className="text-gray-500 text-xs md:text-base">What 50 years of manufacturing gives you that no startup agency ever can.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {whyChoose.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 p-8 md:p-12 rounded-2xl md:rounded-[3.5rem] bg-[#fbfbfb] border border-gray-50 hover:border-[#f6b914]/30 transition-all">
                <span className="text-4xl md:text-6xl font-black text-[#f6b914]/20 font-display shrink-0">{item.id}</span>
                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-black text-[#121212]">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-medium text-xs md:text-base">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Call to Action */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-none px-4 md:px-12 text-center space-y-12">
           <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-display">Our Portfolio</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">Showcase of our premium packaging solutions across diverse industries.</p>
           </div>
           
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="relative aspect-square overflow-hidden group cursor-pointer">
                   <img src={`https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                   <div className="absolute inset-x-8 bottom-8 text-left space-y-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all z-10">
                      <p className="text-[#f6b914] text-[10px] font-black uppercase tracking-widest">Premium Packing</p>
                      <h4 className="text-white font-black text-lg">Work Showcase</h4>
                   </div>
                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500" />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#121212] tracking-tight">Got Questions?</h2>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">Everything you need to know about our rigid boxes, pricing, and process.</p>
          </div>
           <div className="space-y-4">
              {faqs.map((q, i) => (
                <div key={i} className="p-8 bg-[#fbfbfb] rounded-3xl border border-gray-50 hover:border-[#f6b914]/30 transition-all flex justify-between items-center cursor-pointer group">
                   <h4 className="font-bold text-[#121212] group-hover:text-[#f6b914] transition-colors">{q}</h4>
                   <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-sm">
                      <ChevronRight size={16} />
                   </div>
                </div>
              ))}
           </div>
           <div className="mt-16 bg-[#121212] p-12 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between text-white space-y-8 md:space-y-0">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-2xl font-black">Still have questions?</h3>
                <p className="text-gray-400">Our team responds immediately — Mon to Sat, 9 AM to 6:30 PM.</p>
              </div>
              <div className="flex space-x-4">
                <button className="bg-[#f6b914] text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs">WhatsApp Us</button>
                <button onClick={onOpenOrder} className="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs">Request Sample</button>
              </div>
           </div>
        </div>
      </section>
    </motion.div>
  );
};

const GenericServicePage = ({ category, products, onProductClick, onOpenOrder }: { category: string, products: any[], onProductClick: (p: any) => void, onOpenOrder: () => void }) => {
  const industries = [
    { name: "FMCG", icon: <ShoppingBag size={20} /> },
    { name: "Pharma", icon: <PlusSquare size={20} /> },
    { name: "Beauty & Skincare", icon: <Sparkles size={20} /> },
    { name: "Food & Beverages", icon: <UtensilsCrossed size={20} /> },
    { name: "IT & Electronics", icon: <Smartphone size={20} /> },
    { name: "Automotive", icon: <Car size={20} /> },
    { name: "Banking", icon: <Landmark size={20} /> },
    { name: "Telecom", icon: <Radio size={20} /> },
    { name: "Education", icon: <GraduationCap size={20} /> },
    { name: "Hospitality", icon: <Bed size={20} /> },
    { name: "Jewellery & Fashion", icon: <Diamond size={20} /> },
    { name: "Spirits & Liquor", icon: <GlassWater size={20} /> },
    { name: "Real Estate", icon: <Home size={20} /> },
    { name: "Ecommerce", icon: <ShoppingCart size={20} /> },
    { name: "Luxury Products", icon: <Gem size={20} /> },
    { name: "Gifting", icon: <Gift size={20} /> }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#121212] py-16 md:py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={products[0]?.img} className="w-full h-full object-cover grayscale" />
          <div className="absolute inset-0 bg-[#121212]/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4 md:space-y-6">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[10px]">Industrial Excellence</h4>
          <h1 className="text-3xl md:text-5xl font-bold text-white font-display capitalize leading-tight">{category.replace('-', ' ')} <span className="text-[#f6b914]">Packaging</span></h1>
          <p className="text-gray-400 text-sm md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">High-performance solutions for top global brands. Manufacturing since 1975.</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 md:mt-8">
            <button onClick={onOpenOrder} className="bg-[#f6b914] text-black px-6 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-transform text-[10px] md:text-sm">Get a Quote</button>
            <button className="bg-white/10 text-white backdrop-blur-md px-6 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest border border-white/20 hover:bg-white/20 transition-all text-[10px] md:text-sm">WhatsApp specialist</button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#fbfbfb] rounded-2xl md:rounded-[3rem] border border-gray-100 overflow-hidden group hover:border-[#f6b914]/30 hover:shadow-2xl transition-all"
            >
              <div className="h-64 md:h-80 overflow-hidden cursor-pointer" onClick={() => onProductClick(p)}>
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 md:p-10 space-y-6 md:space-y-8">
                <div className="space-y-2">
                   <div className="flex justify-between items-center text-[9px] uppercase font-black text-gray-400 tracking-widest">
                      <span>40+ Clients</span>
                      <div className="flex items-center text-[#f6b914]">
                         <Star size={10} fill="currentColor" />
                         <span className="ml-1 text-black">4.9</span>
                      </div>
                   </div>
                   <h3 className="text-xl font-bold text-[#121212] leading-tight cursor-pointer hover:text-[#f6b914] transition-colors" onClick={() => onProductClick(p)}>{p.title}</h3>
                   <p className="text-[#f6b914] text-[9px] font-bold uppercase tracking-widest">In-House Manufacturing • Custom Sizes</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-black text-gray-400">Material</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.material || 'Premium Board'}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] uppercase font-black text-gray-400">Type</p>
                      <p className="text-[11px] font-bold text-[#121212]">{p.style || 'Custom Design'}</p>
                   </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                   <button onClick={onOpenOrder} className="flex-1 bg-[#121212] text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[9px] md:text-[10px] hover:bg-[#f6b914] transition-colors shadow-lg">Get Quote</button>
                   <button onClick={onOpenOrder} className="flex-1 bg-white border border-gray-100 text-[#121212] py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[9px] md:text-[10px] hover:bg-gray-50 transition-colors">Request Sample</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 md:py-24 bg-[#121212] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12 md:mb-20 space-y-4 md:space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold font-display leading-tight">Industries <span className="text-[#f6b914]">Covered</span></h2>
            <p className="text-gray-400 text-xs md:text-lg leading-relaxed">Solar Print Process is the primary production partner for over 500 B2B clients across these sectors.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
             {industries.map((ind, i) => (
               <div key={i} className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl flex flex-col items-center justify-center space-y-3 md:space-y-4 hover:bg-[#f6b914] hover:text-black transition-all cursor-default group">
                  <div className="text-[#f6b914] group-hover:text-black transition-colors">{ind.icon}</div>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-center leading-tight">{ind.name}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const Footer = ({ setPage }: { setPage: (p: string) => void }) => {
  return (
    <footer className="bg-[#000000] pt-24 pb-12 text-white border-t border-[#f6b914]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <div className="flex flex-col items-start gap-4">
              <img 
                src="https://static.wixstatic.com/shapes/895e2c_b95cb9e5b8d84b41883b14d99d04e47c.svg" 
                alt="Solar Footer Logo" 
                className="h-20 w-auto brightness-0 invert"
                loading="lazy"
                width="150"
                height="40"
                referrerPolicy="no-referrer"
              />
              <p className="text-gray-400 text-xs leading-[1.8] font-medium max-w-xs">
                Established 1975. Custom packaging manufacturer in Noida. 200,000 sq ft facility. Serving FMCG, Pharma, Beauty, Food and 10+ industries.
              </p>
            </div>
          </div>

          {/* Our Products */}
          <div className="space-y-6">
            <h4 className="text-[#f6b914] font-black uppercase tracking-[0.1em] text-xs">Our Products</h4>
            <ul className="space-y-4">
              {[
                'Cosmetics Packaging Manufacturer',
                'Chocolates Boxes Manufacturer',
                'Perfume Boxes Manufacturer',
                'Mono Carton Manufacturer',
                'Rigid Boxes Manufacturer',
                'Carry Bags Manufacturer'
              ].map((label, idx) => (
                <li key={idx}>
                  <button onClick={() => setPage('projects')} className="text-gray-400 hover:text-white text-[11px] font-medium transition-colors text-left">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-6">
            <h4 className="text-[#f6b914] font-black uppercase tracking-[0.1em] text-xs">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+919911767272" className="text-gray-400 hover:text-white text-[11px] font-medium transition-colors">+91 99117 67272</a>
              </li>
              <li>
                <a href="mailto:business@spppl.in" className="text-gray-400 hover:text-white text-[11px] font-medium transition-colors">business@spppl.in</a>
              </li>
              <li>
                <a href="https://wa.me/919911767272" className="text-gray-400 hover:text-white text-[11px] font-medium transition-colors">WhatsApp Now</a>
              </li>
              <li className="text-gray-400 text-[11px] font-medium leading-relaxed">
                C-10, Sector 85, Noida, <br />
                Uttar Pradesh – 201305, India
              </li>
              <li className="text-gray-400 text-[11px] font-medium">
                Mon-Sat: 9:30 AM - 6:00 PM
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-6">
            <h4 className="text-[#f6b914] font-black uppercase tracking-[0.1em] text-xs">Legal</h4>
            <ul className="space-y-4">
              {[
                { label: 'Privacy Policy', id: '#' },
                { label: 'Terms & Conditions', id: '#' },
                { label: 'Cookie Policy', id: '#' },
                { label: 'Disclaimer', id: '#' },
                { label: 'Contact Us', id: 'contact' },
                { label: 'FAQs', id: 'faq' }
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => link.id !== '#' ? setPage(link.id) : null} 
                    className="text-gray-400 hover:text-white text-[11px] font-medium transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900/50 flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <div className="absolute left-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
             <div className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center opacity-40">
                <div className="w-4 h-4 rounded-full bg-white/20" />
             </div>
          </div>
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-medium md:ml-12">© Solar Print Process Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-4 items-center">
             <div className="w-6 h-6 rounded bg-gray-900 flex items-center justify-center border border-gray-800">
                <span className="text-[8px] font-bold text-gray-500">G</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const IndustrySolutions = () => {
  const industries = [
    { name: "Food", icon: <UtensilsCrossed size={20} /> },
    { name: "Beverage & wine", icon: <GlassWater size={20} /> },
    { name: "Tea & coffee", icon: <Coffee size={20} /> },
    { name: "Garment", icon: <Layers size={20} /> },
    { name: "Mooncake", icon: <LayoutDashboard size={20} /> },
    { name: "Cosmetics", icon: <Sparkles size={20} /> },
    { name: "Chocolate & candy", icon: <Package size={20} /> },
    { name: "Hotel", icon: <Building size={20} /> },
    { name: "Bakery & cake", icon: <Cake size={20} /> },
    { name: "Gifts", icon: <Gift size={20} /> },
  ];

  return (
    <AnimatedSection className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#121212] tracking-tight font-display leading-tight">
            <span className="text-[#f6b914] underline decoration-[#f6b914]/30 underline-offset-8">Packaging Solutions</span> are tailored to industry demands
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-medium">Get all customized packaging according to your business needs</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-x-3 md:gap-x-8 gap-y-4">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              whileHover={{ x: 10, backgroundColor: "#fbfaf7" }}
              className="flex items-center justify-between p-4 md:p-6 bg-[#f7f6f2] rounded-xl md:rounded-2xl cursor-pointer group transition-all"
            >
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-700 shadow-sm transition-transform group-hover:scale-110">
                  {ind.icon}
                </div>
                <h3 className="text-lg font-bold text-[#121212] tracking-tight">{ind.name}</h3>
              </div>
              <ChevronDown size={18} className="text-gray-400 group-hover:text-black group-hover:translate-y-0.5 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

const GallerySection = () => {
  const [visibleCount, setVisibleCount] = useState(8);
  
  const boxes = [
    { title: "Luxury Wine Gift Boxes", img: "https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg" },
    { title: "Custom Eyeliner Boxes", img: "https://static.wixstatic.com/media/895e2c_8a5ba4404cc54c779d9b64157b9cdaf7~mv2.webp" },
    { title: "Custom Makeup Boxes", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
    { title: "Custom Perfume Boxes", img: "https://static.wixstatic.com/media/895e2c_9e868308fc9e4f909e74a13884e4e87f~mv2.webp" },
    { title: "Custom Bonbon Boxes", img: "https://static.wixstatic.com/media/895e2c_558158159e1e46aa84960a8e535d09a3~mv2.webp" },
    { title: "Custom Truffle Boxes", img: "https://static.wixstatic.com/media/895e2c_9e868308fc9e4f909e74a13884e4e87f~mv2.webp" },
    { title: "Rigid Chocolate Boxes", img: "https://static.wixstatic.com/media/895e2c_ac7c1b018a6d4b4391da6330bc226465~mv2.webp" },
    { title: "Custom Lipstick Boxes", img: "https://static.wixstatic.com/media/895e2c_8a5ba4404cc54c779d9b64157b9cdaf7~mv2.webp" },
    { title: "Luxury Clothing Boxes", img: "https://static.wixstatic.com/media/7fa905_3e6d7a4779864489b56b4c1855af3531~mv2.png" },
    { title: "Custom Belt Boxes", img: "https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg" },
    { title: "Custom Shoe Boxes", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
    { title: "Tie Boxes", img: "https://static.wixstatic.com/media/895e2c_ac7c1b018a6d4b4391da6330bc226465~mv2.webp" },
    { title: "Rigid Shirt Boxes", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
    { title: "Luxury Handbag Packaging", img: "https://static.wixstatic.com/media/7fa905_30f6bd4f9ae64847a819c448a10ec2ee~mv2.jpg" },
    { title: "Wallet Boxes", img: "https://static.wixstatic.com/media/895e2c_ac7c1b018a6d4b4391da6330bc226465~mv2.webp" },
    { title: "Necklace lid box with insert", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
    { title: "Custom Ring Box", img: "https://static.wixstatic.com/media/895e2c_9e868308fc9e4f909e74a13884e4e87f~mv2.webp" },
    { title: "Custom Necklace Box", img: "https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg" },
    { title: "Candle Rigid Box", img: "https://static.wixstatic.com/media/895e2c_558158159e1e46aa84960a8e535d09a3~mv2.webp" },
    { title: "Watch Box", img: "https://static.wixstatic.com/media/7fa905_3e6d7a4779864489b56b4c1855af3531~mv2.png" },
    { title: "Rigid Box with Insert", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
    { title: "PR Boxes", img: "https://static.wixstatic.com/media/7fa905_30f6bd4f9ae64847a819c448a10ec2ee~mv2.jpg" },
  ];

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 8, boxes.length));
  };

  return (
    <AnimatedSection className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h4 className="text-[#f6b914] font-black uppercase tracking-[0.2em] text-xs">Excellence in Craft</h4>
          <h2 className="text-3xl md:text-5xl font-black text-[#121212]">Rigid Box Gallery</h2>
          <div className="w-20 h-1 bg-[#f6b914] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          <AnimatePresence>
            {boxes.slice(0, visibleCount).map((p, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={i}
              >
                <ThreeDCard
                  className="group relative bg-[#f9f9f9] rounded-2xl md:rounded-3xl overflow-hidden aspect-square border border-gray-100 hover:shadow-2xl transition-all h-full"
                >
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-contain p-4 grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 md:p-6 text-center">
                    <h3 className="text-white font-bold text-sm md:text-base mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">{p.title}</h3>
                    <p className="text-[#f6b914] text-[10px] uppercase font-black tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform delay-75">Custom Luxury Box</p>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < boxes.length && (
          <div className="mt-16 text-center">
            <button 
              onClick={loadMore}
              className="bg-[#121212] text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-transform active:scale-95"
            >
              Load More Boxes
            </button>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
};

const CategoryGrid = () => (
  <AnimatedSection className="py-16 md:py-24 bg-[#fbfbfb]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-6 text-center md:text-left">
        <div className="space-y-4">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[10px]">Structural Diversity</h4>
          <h2 className="text-2xl md:text-4xl font-black text-[#121212] leading-tight">Our Product Categories</h2>
        </div>
        <p className="max-w-md text-gray-500 text-xs md:text-base leading-relaxed">
          From high-density board to solid wood and recyclable tin, we engineer packaging for every product need.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {[
          {
            title: "Metal Boxes",
            desc: "Durable, reusable containers from tinplate or aluminum. Ideal for teas, mints, and luxury gifts.",
            icon: <Layers className="text-[#f6b914]" />,
            items: ["Decorative Gift Tins", "Square Tin Boxes", "Tin Canisters"]
          },
          {
            title: "Wooden Boxes",
            desc: "Solid wood or MDF core offering unmatched durability and natural aesthetic. Sophisticated unboxing.",
            icon: <Coffee className="text-[#f6b914]" />,
            items: ["Wooden Rigid Box", "Hinged Lid Box", "Sliding Drawer Box"]
          },
          {
            title: "Value Added Packs",
            desc: "Limited-edition bundles combining core items with complementary gifts like glassware or coasters.",
            icon: <Heart className="text-[#f6b914]" />,
            items: ["Branded Shipping", "Multi-depth Boxes", "Custom Fold Boxes"]
          }
        ].map((cat, idx) => (
          <ThreeDCard key={idx} className="bg-white p-8 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#f6b914]/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-[#f6b914] group-hover:text-white transition-colors">
              {React.cloneElement(cat.icon as React.ReactElement, { size: 24 })}
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">{cat.title}</h3>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 md:mb-8">{cat.desc}</p>
            <ul className="space-y-2 md:space-y-3">
              {cat.items.map((item, i) => (
                <li key={i} className="flex items-center text-[10px] md:text-sm font-bold text-[#121212]">
                  <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-[#f6b914] rounded-full mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </ThreeDCard>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

const PerfumePackagingPage = ({ setPage, onOpenOrder, onProductClick }: { setPage: (p: string) => void, onOpenOrder: () => void, onProductClick: (p: any) => void }) => {
  const products = [
    {
      title: "Luxury White Oud Perfume Gift Box",
      img: "https://solarprint.com/products/perfume-box/almudaires.jpeg",
      material: "MDF Wood + Velvet Lining",
      style: "Hinged Wooden Presentation Box",
      use: "Perfume Bottle + Oud Chips Storage",
      finish: "Matte White Paint + Gold Fittings",
      rating: 4.9,
      reviews: 41
    },
    {
      title: "Premium Black Perfume Packaging Box",
      img: "https://solarprint.com/products/perfume-box/audacity-solos.png",
      material: "Rigid Board + Art Paper",
      style: "Two Piece Perfume Box",
      use: "100ml Perfume Bottle Packaging",
      finish: "Matte Black + UV Print",
      rating: 4.8,
      reviews: 57
    },
    {
      title: "Luxury Red Car Perfume Burner Box",
      img: "https://solarprint.com/products/perfume-box/car-burner-I.jpg",
      material: "Rigid Board + Art Paper",
      style: "Lift Off Lid Rigid Box",
      use: "Car Burner Gift Packaging",
      finish: "Matte Red + Gold Foil",
      rating: 4.7,
      reviews: 36
    },
    {
      title: "Luxury Black Drawer Perfume Box",
      img: "https://solarprint.com/products/perfume-box/cassie.png",
      material: "Rigid Board + Velvet Insert",
      style: "Drawer Slide Perfume Box",
      use: "Luxury Perfume Bottle Packaging",
      finish: "Matte Black + Gold Foil",
      rating: 4.8,
      reviews: 33
    },
    {
      title: "Premium Roll On Perfume Packaging Box",
      img: "https://solarprint.com/products/perfume-box/forest-essentials-I.png",
      material: "Duplex Board + Printed Paper",
      style: "Straight Tuck End Box",
      use: "10ml Perfume Roll On Packaging",
      finish: "Gloss Lamination + Gold Print",
      rating: 4.9,
      reviews: 62
    },
    {
      title: "Men's Blue Perfume Packaging Box",
      img: "https://solarprint.com/products/perfume-box/passopm-men.jpg",
      material: "Duplex Board + Printed Paper",
      style: "Straight Tuck End Box",
      use: "100ml Perfume Bottle Packaging",
      finish: "Matte Blue + UV Print",
      rating: 4.8,
      reviews: 48
    }
  ];

  const industries = [
    { name: "FMCG", icon: <ShoppingBag size={20} /> },
    { name: "Pharma", icon: <PlusSquare size={20} /> },
    { name: "Beauty & Skincare", icon: <Sparkles size={20} /> },
    { name: "Food & Beverages", icon: <UtensilsCrossed size={20} /> },
    { name: "IT & Electronics", icon: <Smartphone size={20} /> },
    { name: "Automotive", icon: <Car size={20} /> },
    { name: "Banking", icon: <Landmark size={20} /> },
    { name: "Telecom", icon: <Radio size={20} /> },
    { name: "Education", icon: <GraduationCap size={20} /> },
    { name: "Hospitality", icon: <Bed size={20} /> },
    { name: "Jewellery & Fashion", icon: <Diamond size={20} /> },
    { name: "Spirits & Liquor", icon: <GlassWater size={20} /> },
    { name: "Real Estate", icon: <Home size={20} /> },
    { name: "Ecommerce", icon: <ShoppingCart size={20} /> },
    { name: "Luxury Products", icon: <Gem size={20} /> },
    { name: "Gifting", icon: <Gift size={20} /> }
  ];

  const whyChoose = [
    {
      id: "01",
      title: "Direct Manufacturer - Zero Middlemen",
      desc: "You deal directly with the factory. No broker, no reseller. This means 20-35% lower cost and full accountability on every order."
    },
    {
      id: "02",
      title: "50 Years of Proven Production",
      desc: "Since 1975. We have delivered packaging for Fortune 500 companies. Quality processes tested and refined over decades."
    },
    {
      id: "03",
      title: "200,000 Sq Ft - Everything In-House",
      desc: "Design, Print, Cut, Finish, QC, Dispatch - all under one roof. No outsourcing. No delays. No surprises."
    },
    {
      id: "04",
      title: "Quote in 2 Hours. Sample in 3 Days.",
      desc: "WhatsApp or call with your requirement. Detailed quote in 2 hours. Physical sample dispatched within 3 working days."
    }
  ];

  const faqs = [
    "How do I place an order?",
    "Are these boxes suitable for luxury perfumes?",
    "How can I design my custom perfume box?",
    "What’s the cost of custom perfume boxes?",
    "Can I add branding elements to the box?",
    "How do I protect the perfume bottle inside the box?",
    "Can I get a sample before placing a large order?",
    "Is there a minimum order quantity (MOQ)?",
    "What printing options are available?",
    "Can I choose the box size and shape?",
    "What materials are used for custom perfume boxes?",
    "What are custom perfume boxes?"
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#121212] py-16 md:py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://solarprint.com/products/perfume-box/almudaires.jpeg" className="w-full h-full object-cover grayscale" />
          <div className="absolute inset-0 bg-[#121212]/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4 md:space-y-6">
          <h4 className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[9px] md:text-[10px]">Fine Fragrance Packaging</h4>
          <h1 className="text-3xl md:text-5xl font-bold text-white font-display">Perfume <span className="text-[#f6b914]">Packaging</span></h1>
          <p className="text-gray-400 text-sm md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">Luxury presentation for fragrance brands. 50+ years of direct manufacturing expertise for elite perfume houses.</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 md:mt-8">
            <button onClick={onOpenOrder} className="bg-[#f6b914] text-black px-6 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-transform text-[10px] md:text-sm">Get a Quote</button>
            <a href="https://wa.me/919871713676" target="_blank" rel="noreferrer" className="bg-white/10 text-white backdrop-blur-md px-6 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest border border-white/20 hover:bg-white/20 transition-all no-underline text-[10px] md:text-sm">WhatsApp Us</a>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#fbfbfb] rounded-2xl md:rounded-[3rem] border border-gray-100 overflow-hidden group hover:border-[#f6b914]/30 hover:shadow-2xl transition-all"
            >
              <div className="h-64 md:h-80 overflow-hidden cursor-pointer" onClick={() => onProductClick(p)}>
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 md:p-10 space-y-6 md:space-y-8">
                <div className="space-y-2">
                   <div className="flex justify-between items-center text-[9px] uppercase font-black text-gray-400 tracking-widest">
                      <span>{p.reviews} Reviews</span>
                      <div className="flex items-center text-[#f6b914]">
                         <Star size={10} fill="currentColor" />
                         <span className="ml-1 text-black">{p.rating}</span>
                      </div>
                   </div>
                   <h3 className="text-lg md:text-xl font-bold text-[#121212] leading-tight cursor-pointer hover:text-[#f6b914] transition-colors" onClick={() => onProductClick(p)}>{p.title}</h3>
                   <p className="text-[#f6b914] text-[9px] font-bold uppercase tracking-widest">Factory Direct Price • Bulk Orders Available</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] uppercase font-black text-gray-400">Box Material</p>
                      <p className="text-[10px] md:text-[11px] font-bold text-[#121212]">{p.material}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] uppercase font-black text-gray-400">Box Style</p>
                      <p className="text-[10px] md:text-[11px] font-bold text-[#121212]">{p.style}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] uppercase font-black text-gray-400">Use</p>
                      <p className="text-[10px] md:text-[11px] font-bold text-[#121212]">{p.use}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] uppercase font-black text-gray-400">Surface Finishing</p>
                      <p className="text-[10px] md:text-[11px] font-bold text-[#121212]">{p.finish}</p>
                   </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                   <button onClick={onOpenOrder} className="flex-1 bg-[#121212] text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[9px] md:text-[10px] hover:bg-[#f6b914] transition-colors shadow-lg">Get Quote</button>
                   <button onClick={onOpenOrder} className="flex-1 bg-white border border-gray-100 text-[#121212] py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[9px] md:text-[10px] hover:bg-gray-50 transition-colors">Request Sample</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 md:py-24 bg-[#121212] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12 md:mb-16 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold font-display">Industries We <span className="text-[#f6b914]">Serve</span></h2>
            <p className="text-gray-400 text-xs md:text-sm">16 industries. 500+ B2B clients. Trusted packaging partner for India's biggest brands since 1975.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
             {industries.map((ind, i) => (
               <div key={i} className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl flex flex-col items-center justify-center space-y-3 md:space-y-4 hover:bg-[#f6b914] hover:text-black transition-all cursor-default group">
                  <div className="text-[#f6b914] group-hover:text-black transition-colors">{ind.icon}</div>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest leading-tight text-center">{ind.name}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-20 space-y-3">
             <h4 className="text-[#f6b914] font-bold uppercase tracking-widest text-[9px]">The Solar Difference</h4>
             <h2 className="text-2xl md:text-3xl font-black text-[#121212]">Why Brands Choose Solar</h2>
             <p className="text-gray-500 text-xs md:text-sm">What 50 years of manufacturing gives you that no startup agency ever can.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {whyChoose.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 p-8 md:p-12 rounded-2xl md:rounded-[3.5rem] bg-[#fbfbfb] border border-gray-50 hover:border-[#f6b914]/30 transition-all">
                <span className="text-4xl md:text-6xl font-black text-[#f6b914]/20 font-display shrink-0">{item.id}</span>
                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-black text-[#121212]">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-medium text-[13px] md:text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Portfolio */}
      <section className="py-24 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
           <div className="space-y-3">
              <h2 className="text-3xl font-bold text-[#121212]">Our Portfolio</h2>
              <p className="text-gray-500 text-sm max-w-2xl mx-auto">Showcase of our premium packaging solutions across diverse industries. From luxury beauty to fine spirits, food packaging to publications.</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {[
                { title: "Premium Skincare Box", cat: "Beauty & Skincare", img: "https://static.wixstatic.com/media/895e2c_8a5ba4404cc54c779d9b64157b9cdaf7~mv2.webp" },
                { title: "Luxury Spirits Packaging", cat: "Distilleries & Liquor", img: "https://static.wixstatic.com/media/895e2c_9835a8472a314843b035854de096b07f~mv2.webp" },
                { title: "Gourmet Food Box", cat: "Food & Beverages", img: "https://static.wixstatic.com/media/895e2c_558158159e1e46aa84960a8e535d09a3~mv2.webp" },
                { title: "Coffee Table Book", cat: "Publication", img: "https://static.wixstatic.com/media/895e2c_9e868308fc9e4f909e74a13884e4e87f~mv2.webp" },
                { title: "Solar Select Premium", cat: "Solar Select", img: "https://static.wixstatic.com/media/7fa905_4dd6d0f0e3cf45d2964bc9952b3645ab~mv2.jpg" },
                { title: "Elegant Beauty Box", cat: "Beauty & Skincare", img: "https://static.wixstatic.com/media/895e2c_ac7c1b018a6d4b4391da6330bc226465~mv2.webp" }
              ].map((p, i) => (
                <ThreeDCard key={i} className="relative aspect-square rounded-[3rem] overflow-hidden group hover:shadow-2xl transition-all cursor-pointer" onClick={() => onOpenOrder()}>
                   <img src={p.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                   <div className="absolute inset-x-8 bottom-8 text-left space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform">
                      <p className="text-[#f6b914] text-[10px] font-bold uppercase tracking-widest">{p.cat}</p>
                      <h4 className="text-white font-bold text-xl">{p.title}</h4>
                      <button className="bg-white text-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Get Quote</button>
                   </div>
                </ThreeDCard>
              ))}
           </div>
           <p className="text-gray-500 text-sm mt-8 text-center px-4">
             Need custom packaging? We deliver excellence across 5 major categories with 51+ years of manufacturing expertise. Contact us for a personalized quote.
           </p>
        </div>
      </section>

      {/* Trusted By Brands */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
           <div className="space-y-4">
              <h2 className="text-2xl font-black text-[#121212]">Trusted By 500+ Brands</h2>
              <p className="text-gray-500 text-sm">From Fortune 500 companies to emerging brands, leading businesses trust us for premium packaging solutions.</p>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12 items-center justify-items-center opacity-40">
              {[
                "https://static.wixstatic.com/media/7fa905_846419e680834221935f67e6b90165f2~mv2.png",
                "https://static.wixstatic.com/media/7fa905_daf29da24fea47d6accd4cb9186f1084~mv2.png",
                "https://static.wixstatic.com/media/7fa905_dbc21213a18f4098b11fcdb629f18648~mv2.png",
                "https://static.wixstatic.com/media/7fa905_39974beae10b409da01fc74bf91dd67e~mv2.png",
                "https://static.wixstatic.com/media/7fa905_29312c6b31c1473fa60176e66817cb0f~mv2.png",
                "https://static.wixstatic.com/media/7fa905_a0bcd9046aeb422294c5ea8fa0b15bbe~mv2.png",
                "https://static.wixstatic.com/media/7fa905_65e387924fff43f98ac1ef17976f2dd3~mv2.png",
                "https://static.wixstatic.com/media/7fa905_7f6875561a954fdf98a67d1ccc545d9e~mv2.png",
                "https://static.wixstatic.com/media/7fa905_b3830a0ac1bd4472a79c6d4aeb466e18~mv2.png",
                "https://static.wixstatic.com/media/7fa905_2bfb5156cd1742c187db310430a470d8~mv2.png"
              ].map((logo, i) => (
                <div key={i} className="h-16 w-auto">
                   <img src={logo} className="h-full w-auto object-contain grayscale" />
                </div>
              ))}
           </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
           <div className="text-center mb-16 space-y-3">
              <h2 className="text-3xl font-black text-[#121212]">Got Questions?</h2>
              <p className="text-gray-500 text-sm">Frequently Asked Questions — Everything you need to know about our packaging products, pricing, and process.</p>
           </div>
           <div className="space-y-4">
              {faqs.map((q, i) => (
                <div key={i} className="p-8 bg-[#fbfbfb] rounded-3xl border border-gray-50 hover:border-[#f6b914]/30 transition-all flex justify-between items-center cursor-pointer group">
                   <h4 className="font-bold text-[#121212] group-hover:text-[#f6b914] transition-colors">{q}</h4>
                   <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-[#f6b914] group-hover:text-white transition-all shadow-sm">
                      <ChevronRight size={16} />
                   </div>
                </div>
              ))}
           </div>
           <div className="mt-16 bg-[#121212] p-12 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between text-white space-y-8 md:space-y-0">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-2xl font-black">Still have questions?</h3>
                <p className="text-gray-400">Our team responds immediately — Mon to Sat, 9 AM to 6:30 PM.</p>
              </div>
              <div className="flex space-x-4">
                <a href="https://wa.me/919871713676" target="_blank" rel="noreferrer" className="bg-[#f6b914] text-black px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs no-underline">WhatsApp Us</a>
                <button onClick={onOpenOrder} className="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs">Request Sample</button>
              </div>
           </div>
        </div>
      </section>
    </motion.div>
  );
};

// Projects Page
const ProductDetailPage = ({ product, onBack, setPage, categoryName }: { product: any, onBack: () => void, setPage: (p: string) => void, categoryName?: string }) => {
  const [activeImg, setActiveImg] = useState(product.img);
  const thumbnails = [product.img]; 

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-b border-gray-100 mb-8 md:mb-12">
        <div className="flex items-center space-x-2 text-[10px] md:text-sm font-medium text-gray-400">
           <Home size={14} className="text-[#f6b914]" />
           <button onClick={() => setPage('home')} className="hover:text-[#f6b914] transition-colors">Home</button>
           <ChevronRight size={14} />
           <button onClick={onBack} className="hover:text-[#f6b914] transition-colors capitalize">{categoryName || 'Catalogue'}</button>
           <ChevronRight size={14} />
           <span className="text-[#121212] font-black">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Product Section */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <h1 className="text-2xl md:text-3xl font-bold text-[#121212] leading-tight uppercase tracking-tight">{product.title}</h1>
              <p className="text-gray-500 text-sm md:text-lg leading-relaxed font-medium">
                Custom {product.title} is made using high-quality materials to give lids a strong, secure, and reliable closure. {product.title} are crafted using durable materials like kraft, paperboard, or chipboard to ensure product protection. Personalized magnetic packaging is popularly used for a luxurious presentation that opens with a snappy sound to enhance the customer's unboxing experience. Order custom {product.title} today with the brand logo and artwork design in your specific product dimensions at competitive prices.
              </p>
              <div className="flex items-center space-x-4">
                 <div className="text-[#121212] text-sm font-bold uppercase tracking-widest">Minimum Order Quantity: 1000 PCS</div>
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-6">
              <div className="aspect-square md:aspect-[4/3] rounded-none flex items-center justify-center overflow-hidden group">
                <motion.img 
                  key={activeImg}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={activeImg} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>
          </div>

          {/* Quote Form Sidebar */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <QuoteForm theme="beige" />

              {/* Trust Badges */}
              <div className="mt-8 bg-[#fbfbfb] p-4 md:p-6 border border-gray-100 grid grid-cols-2 gap-4 rounded-none">
                 <div className="flex items-center space-x-2 md:space-x-3">
                    <img src="https://res.cloudinary.com/dllvojxqw/images/v1772597894/desk-google_1341628b2d/desk-google_1341628b2d.svg" className="h-6 md:h-8 w-auto" alt="Google" />
                    <div>
                       <p className="text-[8px] md:text-[9px] font-bold text-gray-400 uppercase leading-none">Google Rating</p>
                       <div className="flex items-center space-x-1 mt-1">
                          <span className="text-[10px] md:text-xs font-black">5.0</span>
                          <div className="flex text-[#f6b914]">
                             {[...Array(5)].map((_, i) => <Star key={i} size={6} className="md:w-2 md:h-2" fill="currentColor" />)}
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="flex items-center space-x-2 md:space-x-3 border-l border-gray-200 pl-4">
                    <img src="https://wordpress-1543133-5966699.cloudwaysapps.com/wp-content/uploads/2026/03/desk-trust.svg" className="h-6 md:h-8 w-auto" alt="Trustpilot" />
                    <div>
                       <p className="text-[8px] md:text-[9px] font-bold text-gray-400 uppercase leading-none">Trustpilot</p>
                       <div className="flex items-center space-x-1 mt-1">
                          <span className="text-[8px] md:text-[9px] font-black">4.8 / 5</span>
                          <div className="flex text-[#00b67a]">
                             {[...Array(5)].map((_, i) => <Star key={i} size={6} className="md:w-2 md:h-2" fill="currentColor" />)}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Infrastructure Section */}
      <div className="bg-[#fbfbfb] py-8 md:py-10 border-t border-gray-100 mt-16">
        <div className="max-w-5xl mx-auto px-6">
           <div className="grid lg:grid-cols-2 gap-8 items-center mb-10">
              <div>
                 <h4 className="text-[#f6b914] font-black text-[9px] uppercase tracking-widest mb-2 underline decoration-1 underline-offset-4 decoration-[#f6b914]">Industrial Capability</h4>
                 <h2 className="text-lg md:text-xl font-black text-[#121212] leading-tight font-display mt-2">Advanced Printing Infrastructure</h2>
              </div>
              <div className="space-y-3">
                <p className="text-gray-500 text-[10px] md:text-[11px] leading-relaxed font-medium">
                   Solar Print Process operates on a 3-acre campus with over 200,000 square feet of workspace. Our facility is equipped with state-of-the-art machinery from Komori (Japan) and Miller (Germany).
                </p>
                <div className="flex space-x-6">
                   <div className="flex flex-col">
                      <span className="text-lg font-black text-[#121212]">50+</span>
                      <span className="text-[8px] font-bold text-[#f6b914] uppercase tracking-widest leading-none">Years Exp</span>
                   </div>
                   <div className="flex flex-col border-l border-gray-200 pl-6">
                      <span className="text-lg font-black text-[#121212]">200k</span>
                      <span className="text-[8px] font-bold text-[#f6b914] uppercase tracking-widest leading-none">Sq Ft</span>
                   </div>
                </div>
              </div>
           </div>
 
           <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { title: "Direct Factory", desc: "No middleman. You get factory prices and direct control over quality." },
                { title: "Rapid Sampling", desc: "Get physical samples of your custom packaging within 3 working days." },
                { title: "Premium Quality", desc: "Strict QC processes ensure that every box meets international standards." }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-white border border-gray-100 hover:border-[#f6b914] transition-all group">
                   <h3 className="text-[11px] font-black text-[#121212] mb-1.5 group-hover:text-[#f6b914] transition-colors tracking-tight uppercase">{item.title}</h3>
                   <p className="text-gray-500 text-[10px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
           <h2 className="text-lg md:text-xl font-black text-[#121212] mb-6 font-display leading-tight uppercase tracking-tight">Ready to Order <span className="text-[#c29a6b]">{product.title}</span>?</h2>
           <p className="text-gray-500 max-w-lg mx-auto mb-8 text-[10px] md:text-[11px]">Connect with our production specialists for accurate material consulting and bulk pricing today.</p>
           <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                onClick={() => window.scrollTo({ top: 400, behavior: 'smooth' })} 
                className="bg-[#c29a6b] text-white px-8 py-3.5 rounded-none font-black uppercase tracking-widest hover:bg-[#b08b5f] transition-all text-[10px]"
              >
                Get A Free Quote
              </button>
              <button className="text-[#121212] font-black border-b border-[#121212] pb-0.5 hover:text-[#c29a6b] hover:border-[#c29a6b] transition-all uppercase tracking-widest text-[9px]">Download Catalog</button>
           </div>
        </div>
      </section>
    </div>
  );
};

const ProjectsPage = ({ onOpenOrder }: { onOpenOrder: () => void }) => {
  const sections = [
    {
      title: "BEAUTY & SKINCARE",
      description: "Various packaging and branding materials created for the fashion-forward Beauty & Skincare Industry.",
      images: [
        "https://static.wixstatic.com/media/895e2c_8a5ba4404cc54c779d9b64157b9cdaf7~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_ac7c1b018a6d4b4391da6330bc226465~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_cbbe1b2dbbd2493a945d0d006bf36cca~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_65040f102d8148a4a58574b0365333c4~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_95d2b075e2cd4634ad0d7e18dbcef214~mv2.webp",
        "https://static.wixstatic.com/media/7fa905_adc63c3a573d498ca342f2bc2489b4ea~mv2.jpg"
      ]
    },
    {
      title: "DISTILLERIES & LIQUOR",
      description: "Highlighting top-notch packaging and branding designs for Distilleries & Liquor industry leaders.",
      images: [
        "https://static.wixstatic.com/media/895e2c_9835a8472a314843b035854de096b07f~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_9e411f5f20e74512956185235d54217e~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_769e0b79da384139ad883a1eaf2b9a4a~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_4216a2dc6c974ac9b23e4c2b376aa19b~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_5c072496905540b7b7ce6983c7a630d9~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_a31a6fe2f42b4d4b843e6260517c6056~mv2.webp"
      ]
    },
    {
      title: "FOOD & BEVERAGES",
      description: "Premium packaging collections showcasing our ability to capture attention for products in the Food & Beverage Industry.",
      images: [
        "https://static.wixstatic.com/media/895e2c_558158159e1e46aa84960a8e535d09a3~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_398f8f1a855b406aa27dad82d72512e8~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_6af4cf48a56540e1a98f5749a5866d4f~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_d0b00edc6d8c42cc8fb522b9cf776100~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_bb7f01c0dff640e2886bb184cc59476d~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_c9895ff859d0403da0bd130892a31a7d~mv2.webp"
      ]
    },
    {
      title: "PUBLICATION",
      description: "Carefully created and published academic books, photo journals, coffee table books, and more by Solar Press.",
      images: [
        "https://static.wixstatic.com/media/895e2c_9e868308fc9e4f909e74a13884e4e87f~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_0921877a9e9847928f42ca4a42890e3d~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_f8cd9651cf3e4ed19cf886bf01d4ab93~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_14645d68106148ab86aab772e6e8ba80~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_4a9b5b922dc34573be1db8f1fbf12449~mv2.webp",
        "https://static.wixstatic.com/media/895e2c_d23be581615d4bc3afff0b95f9318f49~mv2.webp"
      ]
    },
    {
      title: "SOLAR SELECT",
      description: "Introducing a curated collection of finely crafted creations spanning various industries. Trusted by TARC, PAYTM, SHAN AND TOAD.",
      images: [
        "https://static.wixstatic.com/media/7fa905_4dd6d0f0e3cf45d2964bc9952b3645ab~mv2.jpg",
        "https://static.wixstatic.com/media/7fa905_dd7bbd636b494e7e82fdc6a7b43163de~mv2.jpg",
        "https://static.wixstatic.com/media/7fa905_257c6cc9c92c41e2b7ede454cbc9dbe6~mv2.png"
      ]
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#0a0a0a] min-h-screen">
      {/* Header */}
      <section className="bg-[#0a0a0a] py-24 md:py-48 text-center relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://static.wixstatic.com/media/895e2c_6c2aa4cc68884be58d487bd60f38ab70~mv2.png" 
            alt="Projects Background" 
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-4 md:space-y-6">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#f6b914] font-bold uppercase tracking-[0.4em] text-[10px] md:text-sm"
          >
            SOLAR PRINT PROCESS
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-[#f6b914] font-display"
          >
            PROJECTS
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm md:text-xl font-medium max-w-3xl mx-auto leading-relaxed"
          >
            Welcome to our gallery section, offering a glimpse into our craftsmanship's depth and quality. Explore to witness our passion for excellence and commitment to exceptional results.
          </motion.p>
        </div>
      </section>

      {sections.map((section, idx) => (
        <section key={idx} className="py-16 md:py-24 bg-[#0a0a0a]">
          <div className="max-w-none px-4 md:px-8">
            <div className="mb-10 md:mb-16 space-y-3 md:space-y-4 px-2">
              <h2 className="text-xl md:text-3xl font-bold text-[#f6b914] font-display">{section.title}</h2>
              <p className="text-gray-400 text-xs md:text-base max-w-2xl leading-relaxed">{section.description}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {section.images.map((img, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.8,
                    delay: (i % 3) * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98]
                  }}
                  viewport={{ once: true, margin: "-50px" }}
                  onClick={onOpenOrder}
                  className="aspect-square overflow-hidden group cursor-pointer relative"
                >
                  <img 
                    src={img} 
                    alt={`${section.title} ${i + 1}`} 
                    loading="lazy"
                    width="400"
                    height="400"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-[1.01]" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center transition-all duration-500">
                    <div className="w-16 h-16 bg-[#f6b914] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all shadow-xl">
                       <PlusSquare size={24} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </motion.div>
  );
};

const Preloader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center p-6"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.8,
        ease: [0, 0.71, 0.2, 1.01],
        scale: {
          type: "spring",
          damping: 12,
          stiffness: 100
        }
      }}
      className="relative flex flex-col items-center"
    >
      <div className="relative mb-12">
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -inset-8 bg-[#f6b914]/10 rounded-full blur-2xl"
        />
        <img 
          src="https://static.wixstatic.com/shapes/895e2c_b95cb9e5b8d84b41883b14d99d04e47c.svg" 
          alt="Solar Logo" 
          className="h-16 md:h-24 w-auto relative z-10"
          loading="eager"
          width="200"
          height="80"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex flex-col items-center space-y-4">
        <div className="w-32 md:w-48 h-[3px] bg-gray-100 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute inset-0 bg-[#f6b914] w-1/2"
          />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#121212]/40"
        >
          Crafting Excellence Since 1975
        </motion.p>
      </div>
    </motion.div>
  </motion.div>
);

const CustomQuoteSection = () => {
  return (
    <section className="py-20 bg-[#f4f4f4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4 max-w-2xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#121212] tracking-tight">Custom Quote</h2>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
            Get a custom quote for luxury rigid boxes designed to protect, showcase, and enhance your products with premium quality and elegant finishing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Part */}
          <div className="relative group flex items-center justify-center order-2 lg:order-1">
            <img 
               src="https://static.wixstatic.com/media/7fa905_30f6bd4f9ae64847a819c448a10ec2ee~mv2.jpg" 
               alt="Luxury Custom Packaging" 
               className="w-full h-auto object-contain mix-blend-multiply drop-shadow-2xl hover:scale-105 transition-transform duration-700"
               referrerPolicy="no-referrer"
            />
          </div>

          {/* Form Part */}
          <div className="lg:max-w-xl w-full mx-auto lg:ml-auto order-1 lg:order-2">
            <QuoteForm theme="beige" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<{product: any, category: string} | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedProduct]);

  return (
    <div className="min-h-screen bg-white font-sans text-[#121212] selection:bg-[#f6b914]/30 selection:text-[#121212]">
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>
      <TopBar />
      <Navbar setPage={(p) => { setPage(p); setSelectedProduct(null); }} currentPage={page} onOpenOrder={() => setIsOrderModalOpen(true)} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProduct ? selectedProduct.product.title : page}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {selectedProduct ? (
              <ProductDetailPage 
                product={selectedProduct.product} 
                categoryName={selectedProduct.category}
                setPage={setPage} 
                onBack={() => setSelectedProduct(null)} 
              />
            ) : page === 'projects' ? (
              <ProjectsPage onOpenOrder={() => setIsOrderModalOpen(true)} />
            ) : page === 'faq' ? (
              <FAQPage />
            ) : page === 'about' ? (
              <AboutUsPage />
            ) : page === 'contact' ? (
              <ContactUsPage />
            ) : page === 'service-rigid' ? (
              <RigidBoxesPage setPage={setPage} onOpenOrder={() => setIsOrderModalOpen(true)} onProductClick={(p) => setSelectedProduct({ product: p, category: 'Rigid Boxes' })} />
            ) : page === 'service-perfume' ? (
              <PerfumePackagingPage setPage={setPage} onOpenOrder={() => setIsOrderModalOpen(true)} onProductClick={(p) => setSelectedProduct({ product: p, category: 'Perfume Packaging' })} />
            ) : page.startsWith('service-') ? (
              <GenericServicePage 
                category={page.split('-')[1]} 
                onProductClick={(p) => setSelectedProduct({ product: p, category: page.split('-')[1] })}
                onOpenOrder={() => setIsOrderModalOpen(true)}
                products={[
                  { title: "Premium " + page.split('-')[1] + " Solution", img: "https://static.wixstatic.com/media/7fa905_bae495005fb34c20bb5d3d376f9d9b35~mv2.jpg" },
                  { title: "Standard " + page.split('-')[1] + " Box", img: "https://static.wixstatic.com/media/7fa905_8926ef9550364b36a6bec293c24523b5~mv2.jpg" },
                  { title: "Eco-Friendly " + page.split('-')[1] + " Pack", img: "https://static.wixstatic.com/media/7fa905_3e6d7a4779864489b56b4c1855af3531~mv2.png" }
                ]}
              />
            ) : (
              <div className="overflow-hidden">
                <Hero setPage={setPage} />
                
                <ClientCarousel />
    
                <VisionMission />
                <ServicesSection setPage={setPage} />
                <IndustrySolutions />
                <GallerySection />
                <CategoryGrid />
                <Stats />
                <Features />
                <CustomQuoteSection />
                <BlogSection />
    
                {/* Global CTA */}
                <section className="py-20 relative overflow-hidden">
                  <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="bg-[#f6b914] rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 lg:p-20 text-white flex flex-col lg:flex-row items-center justify-between shadow-2xl overflow-hidden relative group">
                      <div className="space-y-4 md:space-y-6 max-w-xl text-center lg:text-left mb-10 lg:mb-0">
                        <h2 className="text-xl md:text-2xl font-bold font-display leading-tight">Ready to elevate your product unboxing experience?</h2>
                        <p className="text-white/80 text-sm md:text-base">Contact our production specialists for custom packaging quotes and material consulting today.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <button 
                          onClick={() => setPage('contact')}
                          className="bg-white text-[#f6b914] px-8 md:px-10 py-4 md:py-5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform uppercase tracking-widest text-xs md:text-sm"
                        >
                          Get A Quote
                        </button>
                        <button className="bg-[#121212] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform uppercase tracking-widest text-xs md:text-sm border border-black/10">View Portfolio</button>
                      </div>
                      {/* Decorative circle in CTA */}
                      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-10 group-hover:scale-125 transition-transform duration-1000" />
                    </div>
                  </div>
                </section>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPage={setPage} />
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />

      {/* Floating scroll to top */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
        className="fixed bottom-8 right-8 w-12 h-12 bg-[#f6b914] text-white rounded-full flex items-center justify-center shadow-2xl z-[100]"
      >
        <ArrowUp size={20} />
      </motion.button>
    </div>
  );
}
