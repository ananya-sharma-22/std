export default function Header() {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-circle">V</div>
          <div className="logo-text">
            <strong>Virtual Studio</strong>
            <span>Bespoke Customization</span>
          </div>
        </div>

        <input
          type="text"
          placeholder="Search fabrics, styles..."
          className="header-search"
        />
      </div>
    </header>
  );
}
