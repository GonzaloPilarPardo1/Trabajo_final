import './Header.css'
export default function HeaderLeftSide() {
  return (
    <header className="leftSide_wh_logo">
      <div className="wh_logo_text">WhatsApp</div>
      <div className="wh_logo_iconos">
        <i class="bi bi-three-dots-vertical"></i>
        <div>+</div>
      </div>
    </header>
  );
}
