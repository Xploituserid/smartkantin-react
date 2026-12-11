import { useState } from 'react';

export default function MenuCard({ item, onAddToOrder }) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  return (
    <div className="menu-card">
      <div className="menu-header">
        <h3>{item.name}</h3>
        <span className="price">Rp {item.price.toLocaleString('id-ID')}</span>
      </div>
      <p className="category">{item.category}</p>

      {isDetailOpen && (
        <p className="description">{item.description}</p>
      )}

      <div className="card-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setIsDetailOpen((prev) => !prev)}
        >
          {isDetailOpen ? 'Tutup Detail' : 'Lihat Detail'}
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onAddToOrder(item)}
        >
          + Pesan
        </button>
      </div>
    </div>
  );
}