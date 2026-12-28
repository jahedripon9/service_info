import DhakaClock from "./DhakaClock.jsx";

export default function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="kicker">সিলেট · সুরমা মার্কেট · অনলাইন সেবা কেন্দ্র</p>
            <h1 className="hero-title display">
              <span className="l1">মাষ্টার ফটোস্ট্যাট</span>
              <span className="l2 grad-text">
                এন্ড{" "}
                <span className="hero-underline-word">কম্পিউটার<svg
                    className="hero-underline"
                    viewBox="0 0 240 16"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      className="hero-underline-stroke hero-underline-stroke-1"
                      d="M 3.5 7.4 C 32 3.4 66 4.7 102 6.0 C 138 7.3 176 4.2 212 5.7 C 223 6.1 230 6.7 236.5 7.3"
                    />
                    <path
                      className="hero-underline-stroke hero-underline-stroke-2"
                      d="M 9 12.6 C 42 9.6 78 11.2 114 11.9 C 150 12.6 188 10.0 226 11.5"
                    />
                  </svg></span>
              </span>
            </h1>
            <p className="hero-wordmark">Master Photostate &amp; Computer</p>
            <p className="lede">
              সরকারি অনলাইন আবেদন, জাতীয় পরিচয়পত্র, পাসপোর্ট, শিক্ষা বোর্ড,
              পুলিশ ক্লিয়ারেন্স ও আরও অনেক সেবা — এক ছাদের নিচে, নির্ভুল ও
              দ্রুত।
            </p>

            <div
              className="divider"
              style={{ maxWidth: "320px", margin: "1.5rem 0 0" }}
            >
              <i></i>
              <i></i>
            </div>

            <div className="cta-row">
              <a className="btn btn-primary" href="#services">
                আমাদের সেবা দেখুন
                <span className="bi" aria-hidden="true">
                  <svg
                    className="ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </a>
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
                WhatsApp-এ কথা বলুন
              </a>
            </div>

            <div className="stats">
              <div className="stat stat-shimmer">
                <span className="stat-shimmer-ring" aria-hidden="true">
                  <span className="stat-shimmer-rotor" />
                </span>
                <span className="stat-shimmer-glow" aria-hidden="true" />
                <span className="stat-shimmer-comet" aria-hidden="true" />
                <span className="stat-shimmer-dot" aria-hidden="true" />
                <div className="num display">১২+ সেবা</div>
                <div className="lbl">সরকারি ও অনলাইন</div>
              </div>
              <div className="stat stat-shimmer">
                <span className="stat-shimmer-ring" aria-hidden="true">
                  <span className="stat-shimmer-rotor" />
                </span>
                <span className="stat-shimmer-glow" aria-hidden="true" />
                <span className="stat-shimmer-comet" aria-hidden="true" />
                <span className="stat-shimmer-dot" aria-hidden="true" />
                <div className="num display">দ্রুত</div>
                <div className="lbl">নির্ভুল আবেদন</div>
              </div>
              <div className="stat stat-shimmer">
                <span className="stat-shimmer-ring" aria-hidden="true">
                  <span className="stat-shimmer-rotor" />
                </span>
                <span className="stat-shimmer-glow" aria-hidden="true" />
                <span className="stat-shimmer-comet" aria-hidden="true" />
                <span className="stat-shimmer-dot" aria-hidden="true" />
                <div className="num display">সিলেট</div>
                <div className="lbl">১৫, সুরমা মার্কেট</div>
              </div>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-clock">
              <DhakaClock />
            </div>

            {/* Hero Orbit SVG */}
            <div className="hero-visual" aria-hidden="true">
              <svg
                className="svc-orbit"
                viewBox="0 0 520 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle className="ring" cx="260" cy="260" r="210" />
                <circle className="ring-dash" cx="260" cy="260" r="165" />
                <circle className="ring" cx="260" cy="260" r="110" />
                <circle className="ripple" cx="260" cy="260" r="60" />
                <circle className="ripple r2" cx="260" cy="260" r="60" />

                {/* Orbiting service icons */}
                <g className="orbit">
                  {/* Node 1 */}
                  <g
                    className="node"
                    transform="translate(260, 50)"
                    style={{ "--c": "#16a34a" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-enamjari" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 2 */}
                  <g
                    className="node"
                    transform="translate(424, 130)"
                    style={{ "--c": "#e3141f" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-epassport" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 3 */}
                  <g
                    className="node"
                    transform="translate(465, 307)"
                    style={{ "--c": "#3557ff" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-nid" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 4 */}
                  <g
                    className="node"
                    transform="translate(351, 449)"
                    style={{ "--c": "#e3141f" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-gd" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 5 */}
                  <g
                    className="node"
                    transform="translate(169, 449)"
                    style={{ "--c": "#16a34a" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-board" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 6 */}
                  <g
                    className="node"
                    transform="translate(55, 307)"
                    style={{ "--c": "#3557ff" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-pcc" />
                      </svg>
                    </g>
                  </g>
                  {/* Node 7 */}
                  <g
                    className="node"
                    transform="translate(96, 130)"
                    style={{ "--c": "#16a34a" }}
                  >
                    <g className="flip">
                      <circle className="node-glow" r="32" />
                      <rect
                        className="tile"
                        x="-24"
                        y="-24"
                        width="48"
                        height="48"
                        rx="14"
                      />
                      <svg x="-13" y="-13" width="26" height="26" className="ni">
                        <use href="#i-etin" />
                      </svg>
                    </g>
                  </g>
                </g>

                {/* Center Hub */}
                <g className="hub-pulse">
                  <circle className="hub-halo" cx="260" cy="260" r="64" />
                  <rect
                    className="hub-tile"
                    x="214"
                    y="214"
                    width="92"
                    height="92"
                    rx="26"
                  />
                  <svg x="236" y="236" width="48" height="48" className="hi">
                    <use href="#i-hub" />
                  </svg>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
