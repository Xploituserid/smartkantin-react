export default function OrderSummaryBar({ orders, totalPrice, onClearOrder }) {
  return (
    <footer className="sticky-bottom">
      <div className="summary-info">
        <span>Total Pesanan ({orders.length} item)</span>
        <strong>Rp {totalPrice.toLocaleString('id-ID')}</strong>
      </div>
      <div className="summary-actions">
        {orders.length > 0 && (
          <button type="button" className="btn-reset" onClick={onClearOrder}>
            Reset
          </button>
        )}
        <button
          type="button"
          className="btn-checkout"
          disabled={orders.length === 0}
          onClick={() => alert(`Lanjut ke pembayaran QRIS / Cash / Transfer Bank sebesar Rp ${totalPrice.toLocaleString('id-ID')}`)}
        >
          Lanjut Bayar
        </button>
      </div>
    </footer>
  );
}