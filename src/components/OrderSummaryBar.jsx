export default function OrderSummaryBar({ menuName, totalPrice, selectedPayment, onConfirm }) {
  return (
    <footer className="figma-footer">
      <button
        type="button"
        className="confirm-maroon-btn"
        onClick={onConfirm}
      >
        Pesan {menuName} ({selectedPayment}) — Rp. {totalPrice.toLocaleString('id-ID')}
      </button>
    </footer>
  );
}