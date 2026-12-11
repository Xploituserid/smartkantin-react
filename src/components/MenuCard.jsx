import { useState } from 'react';

export default function MenuCard({ item, selectedPayment, onSelectPayment }) {
  const [showNote, setShowNote] = useState(false);

  const paymentMethods = [
    { id: 'qris', label: 'QRIS', badge: 'QRIS' },
    { id: 'cash', label: 'Bayar Cash', badge: 'CASH' },
    { id: 'bank', label: 'Transfer Bank', badge: 'BANK' }
  ];

  return (
    <div className="detail-card">
      <h2 className="menu-title">{item.name}</h2>

      <div className="image-wrapper">
        <img src={item.image} alt={item.name} className="food-circle-img" />
      </div>

      <div className="price-pill">
        Rp. {item.price.toLocaleString('id-ID')}
      </div>

      <button
        type="button"
        className="maroon-banner-btn"
        onClick={() => setShowNote((prev) => !prev)}
      >
        {showNote ? 'Sembunyikan Deskripsi Menu' : 'Pilih Metode Pembayaran Anda'}
      </button>

      {showNote && (
        <p className="menu-desc-box">{item.description}</p>
      )}

      <div className="payment-list">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            type="button"
            className={selectedPayment === method.label ? 'payment-item selected' : 'payment-item'}
            onClick={() => onSelectPayment(method.label)}
          >
            <span className="payment-badge">{method.badge}</span>
            <span className="payment-label">{method.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}