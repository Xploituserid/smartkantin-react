export default function Navbar({ appTitle, menus, selectedMenuId, onSelectMenu }) {
  return (
    <header className="figma-header">
      <div className="top-bar">
        <span className="back-icon">‹</span>
        <h1>{appTitle}</h1>
      </div>

      <div className="menu-switcher">
        {menus.map((menu) => (
          <button
            key={menu.id}
            type="button"
            className={selectedMenuId === menu.id ? 'menu-thumb active' : 'menu-thumb'}
            onClick={() => onSelectMenu(menu.id)}
          >
            <img src={menu.image} alt={menu.name} />
            <span>{menu.name}</span>
          </button>
        ))}
      </div>
    </header>
  );
}