import { useState } from 'react';
import Navbar from './components/Navbar';
import MenuCard from './components/MenuCard';
import OrderSummaryBar from './components/OrderSummaryBar';
import './App.css';

const MENU_ITEMS = [
  {
    id: 'menu-1',
    name: 'Pecel Ayam',
    category: 'Paket Nasi',
    price: 18000,
    description: 'Ayam goreng gurih disajikan dengan nasi hangat, sambal terasi, dan lalapan segar.'
  },
  {
    id: 'menu-2',
    name: 'Ayam Geprek',
    category: 'Paket Pedas',
    price: 16000,
    description: 'Ayam crispy geprek dengan sambal bawang pedas level 1–3 dan nasi putih.'
  },
  {
    id: 'menu-3',
    name: 'Pecel Lele',
    category: 'Paket Nasi',
    price: 15000,
    description: 'Dua ekor lele goreng renyah lengkap dengan sambal tomat dan lalapan.'
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [orders, setOrders] = useState([]);

  const filteredMenus = selectedCategory === 'Semua'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((menu) => menu.category === selectedCategory);

  const handleAddToOrder = (menuItem) => {
    setOrders((prevOrders) => [...prevOrders, menuItem]);
  };

  const handleClearOrder = () => {
    setOrders([]);
  };

  const totalPrice = orders.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app-container">
      <Navbar appTitle="SmartKantin" totalItems={orders.length} />

      <main className="main-content">
        <div className="filter-bar">
          {['Semua', 'Paket Nasi', 'Paket Pedas'].map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <section className="menu-list">
          {filteredMenus.map((menu) => (
            <MenuCard
              key={menu.id}
              item={menu}
              onAddToOrder={handleAddToOrder}
            />
          ))}
        </section>
      </main>

      <OrderSummaryBar
        orders={orders}
        totalPrice={totalPrice}
        onClearOrder={handleClearOrder}
      />
    </div>
  );
}