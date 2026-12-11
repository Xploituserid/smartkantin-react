export default function Navbar({ appTitle, totalItems }) {
  return (
    <header className="navbar">
      <div>
        <h1>{appTitle}</h1>
        <p className="subtitle">Katalog Menu Kantin Kampus</p>
      </div>
      <div className="badge-cart">
        Pesanan: <strong>{totalItems} item</strong>
      </div>
    </header>
  );
}