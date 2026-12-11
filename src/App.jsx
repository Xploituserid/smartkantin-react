import { useState } from 'react';
import Navbar from './components/Navbar';
import MenuCard from './components/MenuCard';
import OrderSummaryBar from './components/OrderSummaryBar';
import './App.css';

const MENU_ITEMS = [
  {
    id: 'pecel-ayam',
    name: 'Pecel Ayam',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80',
    description: 'Nasi hangat dengan ayam goreng bumbu kuning, sambal terasi khas kantin, dan lalapan segar.'
  },
  {
    id: 'ayam-geprek',
    name: 'Ayam Geprek',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',
    description: 'Ayam krispi digeprek dengan sambal bawang pedas dan nasi putih pulen.'
  },
  {
    id: 'pecel-lele',
    name: 'Pecel Lele',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&q=80',
    description: 'Lele goreng renyah disajikan bersama nasi putih, sambal tomat, dan lalapan.'
  }
];

export default function App() {
  const [selectedMenuId, setSelectedMenuId] = useState('pecel-ayam');
  const [selectedPayment, setSelectedPayment] = useState('QRIS');

  const activeMenu = MENU_ITEMS.find((item) => item.id === selectedMenuId) || MENU_ITEMS[0];

  const handleConfirmOrder = () => {
    alert(
      `Pesanan Dikonfirmasi!\nMenu: ${activeMenu.name}\nTotal: Rp. ${activeMenu.price.toLocaleString('id-ID')}\nMetode: ${selectedPayment}`
    );
  };

  return (
    <div className="phone-frame">
      <Navbar
        appTitle="SMART KANTIN"
        menus={MENU_ITEMS}
        selectedMenuId={selectedMenuId}
        onSelectMenu={setSelectedMenuId}
      />

      <main className="screen-body">
        <MenuCard
          item={activeMenu}
          selectedPayment={selectedPayment}
          onSelectPayment={setSelectedPayment}
        />
      </main>

      <OrderSummaryBar
        menuName={activeMenu.name}
        totalPrice={activeMenu.price}
        selectedPayment={selectedPayment}
        onConfirm={handleConfirmOrder}
      />
    </div>
  );
}