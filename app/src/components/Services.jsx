import { serviceItems } from "../data/services.js";

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-head">
          <p className="kicker">আমাদের সেবাসমূহ</p>
          <h2 className="display">যা যা করতে পারবেন</h2>
          <div className="divider">
            <i></i>
            <i></i>
          </div>
          <p>
            যেকোনো অনলাইন আবেদনের আগে প্রয়োজনীয় কাগজপত্র ও ফি সম্পর্কে জানতে
            সরাসরি কল বা মেসেজ করুন।
          </p>
        </div>

        <div className="grid">
          {serviceItems.map((service) => (
            <article
              key={service.id}
              className={`bento-card tone-${service.tone}`}
            >
              <div className="card-top">
                <div className="icon-group">
                  <span className="mini-box primary" aria-hidden="true">
                    <svg className="ic">
                      <use href={`#${service.icon}`} />
                    </svg>
                  </span>
                  <span className="mini-box secondary" aria-hidden="true">
                    <svg className="ic">
                      <use href={`#${service.iconSecondary}`} />
                    </svg>
                  </span>
                </div>
                <span className="ring-dot" aria-hidden="true"></span>
              </div>
              <h3 className="card-title display">{service.title}</h3>
              <p className="card-desc">{service.desc}</p>
              <div className="card-foot">
                <span className="pill-tag">{service.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
