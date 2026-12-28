export default function FloatingActionButton() {
  return (
    <nav className="fab" aria-label="দ্রুত যোগাযোগ">
      <a className="fab-call" href="tel:01558745242" aria-label="কল করুন">
        <span className="fab-ico" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <use href="#i-phone" />
          </svg>
        </span>
        <span className="fab-label">কল করুন</span>
      </a>
      <a
        className="fab-wa"
        href="https://wa.me/8801558745242"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp করুন"
      >
        <span className="fab-ico" aria-hidden="true">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
            <use href="#i-wa" />
          </svg>
        </span>
        <span className="fab-label">WhatsApp</span>
      </a>
    </nav>
  );
}
