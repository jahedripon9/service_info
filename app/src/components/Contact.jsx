export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner">
          <p className="kicker">যোগাযোগ</p>
          <h2 className="display">আজই আসুন বা কল করুন</h2>
          <div className="divider">
            <i></i>
            <i></i>
          </div>
          <p className="contact-addr">
            ১৫, সুরমা মার্কেট, বন্দরবাজার, সিলেট · মোবাইল:{" "}
            <a href="tel:01558745242">০১৫৫ ৮৭৪৫২৪২</a>
          </p>

          <div className="cta-row" style={{ justifyContent: "center" }}>
            <a
              className="btn btn-wa"
              href="https://wa.me/8801558745242"
              target="_blank"
              rel="noopener"
            >
              <span className="bi" aria-hidden="true">
                <svg
                  className="ic"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <use href="#i-wa" />
                </svg>
              </span>
              WhatsApp করুন
            </a>
            <a className="btn btn-primary" href="tel:01558745242">
              <span className="bi" aria-hidden="true">
                <svg
                  className="ic"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <use href="#i-phone" />
                </svg>
              </span>
              ০১৫৫ ৮৭৪৫২৪২
            </a>
          </div>

          <div className="hours">
            <span className="dot" aria-hidden="true"></span>
            শনি – বৃহস্পতি: সকাল ৯:০০ – রাত ৯:০০
          </div>
        </div>
      </div>
    </section>
  );
}
