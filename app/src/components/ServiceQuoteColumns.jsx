import { serviceItems } from "../data/services.js";

const columnSplit = Math.ceil(serviceItems.length / 2);

const quoteColumns = [
  { key: "up", items: serviceItems.slice(0, columnSplit) },
  { key: "down", items: serviceItems.slice(columnSplit) },
];

const copyLayers = [{ hidden: false }, { hidden: true }];

function QuoteCard({ service }) {
  return (
    <article className={`quote-card tone-${service.tone}`}>
      <span className="quote-mark" aria-hidden="true">
        “
      </span>
      <h3 className="quote-title display">{service.title}</h3>
      <p className="quote-desc">{service.desc}</p>
      <div className="card-foot">
        <span className="pill-tag">{service.tag}</span>
      </div>
    </article>
  );
}

export default function ServiceQuoteColumns() {
  return (
    <section id="service-scope" className="service-quotes">
      <div className="container">
        <div className="section-head">
          <p className="kicker">আমাদের সেবা</p>
          <h2 className="display">আমাদের সেবার পরিধি</h2>
          <div className="divider">
            <i></i>
            <i></i>
          </div>
          <p>
            প্রতিটি সেবার সংক্ষিপ্ত পরিচয় এক নজরে — বিস্তারিত জানতে সরাসরি কল
            বা মেসেজ করুন।
          </p>
        </div>

        <div className="quote-columns">
          {quoteColumns.map((column) => (
            <div
              key={column.key}
              className={`quote-column quote-column-${column.key}`}
            >
              <div className="quote-track">
                <div className="quote-rail">
                  <div className="quote-rail-inner">
                    {copyLayers.map((layer, layerIndex) => (
                      <div
                        key={layerIndex}
                        className="quote-copy"
                        aria-hidden={layer.hidden ? "true" : undefined}
                      >
                        {column.items.map((service) => (
                          <QuoteCard key={service.id} service={service} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
