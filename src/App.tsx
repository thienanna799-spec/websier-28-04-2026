import { CartProvider } from './hooks/useCart';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import AboutUs from './components/AboutUs';
import Features from './components/Features';
import ProductGrid from './components/ProductGrid';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-bg-light dark:bg-slate-950 font-sans selection:bg-primary-blue/10">
        <Header />
        <main>
          <Hero />
          <CategoryGrid />
          <AboutUs />
          <Features />
          <ProductGrid />
          <ContactSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
