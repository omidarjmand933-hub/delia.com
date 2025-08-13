import React, { useState } from 'react';
import './index.css';

const services = [
  { id: 'staging', title: 'Home Staging', desc: 'Curated styling to showcase a property’s best features — faster sales, higher offers.', bullets: ['Full room styling', 'Furniture & accessories', 'Photo-ready presentation'] },
  { id: 'photography', title: 'Professional Photography', desc: 'High-end photography tailored for listings, editorial and social.', bullets: ['Staging-aware shoots', 'Twilight & drone options', 'Image retouching'] },
  { id: 'makeover', title: 'Makeovers & Refreshes', desc: 'Low-budget design refreshes to lift spaces without heavy construction.', bullets: ['Color & material edits', 'Styling plan & shopping list', 'Soft-furnishings focus'] }
];

const portfolio = [
  { id: 1, title: 'Sardinia Villa Staging', tag: 'Staging', img: 'https://source.unsplash.com/collection/190727/800x600' },
  { id: 2, title: 'Cagliari Apartment Photoshoot', tag: 'Photography', img: 'https://source.unsplash.com/collection/190728/800x600' },
  { id: 3, title: 'Palermo Makeover', tag: 'Makeover', img: 'https://source.unsplash.com/collection/190729/800x600' },
  { id: 4, title: 'Rome Listing Refresh', tag: 'Staging', img: 'https://source.unsplash.com/collection/190730/800x600' }
];

const places = [
  { id: 'catania', name: 'Catania — Old Town Strolls', desc: 'Seaside markets, volcanic-era streets, intimate restaurants.' },
  { id: 'salina', name: 'Salina — Quiet Island Escape', desc: 'Ideal for creatives and intimate shoots.' },
  { id: 'taormina', name: 'Taormina — Scenic Views & Luxury', desc: 'Great backdrop for hotel staging and shoots.' }
];

const products = [
  { id: 'j1', title: 'Handmade Silver Pendant', price: '€120', category: 'Jewelry', img: 'https://source.unsplash.com/collection/1127163/400x400' },
  { id: 'm1', title: 'Delia Canvas Tote', price: '€35', category: 'Merch', img: 'https://source.unsplash.com/collection/190731/400x400' },
  { id: 'a1', title: 'Vintage Italian Vase', price: '€220', category: 'Antique', img: 'https://source.unsplash.com/collection/190732/400x400' }
];

export default function App() {
  const [selectedService, setSelectedService] = useState(services[0].id);
  const [shopFilter, setShopFilter] = useState('All');
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [subscribed, setSubscribed] = useState(false);
  const filteredProducts = shopFilter === 'All' ? products : products.filter(p => p.category === shopFilter);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${contact.name || 'friend'} — we received your message!`);
    setContact({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">DL</div>
            <div>
              <h1 className="text-xl font-semibold">Delia</h1>
              <p className="text-xs text-gray-500">Staging • Pro Photography • Makeovers</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#places">Airbnb & Places</a>
            <a href="#shop">Shop</a>
            <a href="#contact" className="bg-gray-900 text-white px-4 py-2 rounded">Contact</a>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold">Spaces that speak — staged, shot, and styled for sale or stay.</h2>
            <p className="mt-4 text-gray-600">Delia helps property owners present their spaces in the best light — focused on staging, professional photography and tasteful makeovers.</p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" className="bg-emerald-600 text-white px-5 py-3 rounded-md">Book a consult</a>
              <a href="#portfolio" className="border border-gray-300 px-5 py-3 rounded-md">View portfolio</a>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="https://source.unsplash.com/featured/?interior,home" alt="hero" className="w-full h-96 object-cover" />
          </div>
        </section>
        <section id="services" className="mt-16 grid md:grid-cols-3 gap-6">
          {services.map(s => (
            <button key={s.id} onClick={() => setSelectedService(s.id)} className={`p-6 rounded-lg border ${selectedService === s.id ? 'border-emerald-600 bg-white shadow' : 'border-gray-200 bg-gray-50'}`}>
              <h4 className="font-semibold text-lg">{s.title}</h4>
              <p className="mt-2 text-gray-600 text-sm">{s.desc}</p>
              <ul className="mt-3 text-xs text-gray-500 space-y-1">
                {s.bullets.map((b,i) => <li key={i}>• {b}</li>)}
              </ul>
            </button>
          ))}
        </section>
        <section id="portfolio" className="mt-16 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {portfolio.map(p => (
            <div key={p.id} className="rounded overflow-hidden shadow-sm bg-white">
              <img src={p.img} alt={p.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="text-sm font-semibold">{p.title}</div>
                <div className="text-xs text-gray-500 mt-2">{p.tag}</div>
              </div>
            </div>
          ))}
        </section>
        <section id="places" className="mt-16 grid md:grid-cols-3 gap-6">
          {places.map(pl => (
            <div key={pl.id} className="p-4 rounded-lg bg-white shadow-sm">
              <h4 className="font-semibold">{pl.name}</h4>
              <p className="mt-2 text-sm text-gray-600">{pl.desc}</p>
            </div>
          ))}
        </section>
        <section id="shop" className="mt-16">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Shop — Jewelry, Merch & Antiques</h3>
            <select value={shopFilter} onChange={(e) => setShopFilter(e.target.value)} className="border rounded p-2 text-sm">
              <option>All</option>
              <option>Jewelry</option>
              <option>Merch</option>
              <option>Antique</option>
            </select>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map(p => (
              <div key={p.id} className="bg-white rounded shadow-sm overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-gray-600">{p.category}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-lg font-bold">{p.price}</div>
                    <button className="border px-3 py-2 rounded text-sm">Add to cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="mt-16 bg-white p-8 rounded-lg shadow-sm grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <div className="mt-6 space-y-3 text-sm">
              <div><strong>Email:</strong> studio@delia.example</div>
              <div><strong>Phone:</strong> +39 012 345 6789</div>
              <div><strong>Based in:</strong> Italy</div>
            </div>
          </div>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <input required value={contact.name} onChange={e => setContact({ ...contact, name: e.target.value })} placeholder="Your name" className="w-full border p-3 rounded" />
            <input required value={contact.email} onChange={e => setContact({ ...contact, email: e.target.value })} placeholder="Email" className="w-full border p-3 rounded" />
            <textarea required value={contact.message} onChange={e => setContact({ ...contact, message: e.target.value })} placeholder="Tell us about your project" className="w-full border p-3 rounded h-36" />
            <button type="submit" className="bg-emerald-600 text-white px-6 py-3 rounded">Send message</button>
          </form>
        </section>
        <footer className="mt-16 text-center text-sm text-gray-500">
          <div>© {new Date().getFullYear()} Delia</div>
        </footer>
      </main>
    </div>
  );
}
