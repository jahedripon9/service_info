export default function WhyUs() {
  return (
    <section id="why" className="why-bg">
      <div className="container">
        <div className="why-wrap">
          <div className="why-intro">
            <p className="kicker">কেন আমরা</p>
            <h2 className="display">এক ছাদের নিচে সব সেবা</h2>
            <p>
              সরকারি ও অনলাইন ফরম পূরণে সামান্য ভুলেও বড় ভোগান্তি হতে পারে।
              আমরা প্রতিটি কাগজ যাচাই করে নির্ভুলভাবে আবেদন সম্পন্ন করি।
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact">
                দোকানে আসুন
              </a>
              <a className="btn btn-ghost" href="tel:01558745242">
                কল করুন
              </a>
            </div>
          </div>

          <div className="value-list">
            <div className="glowcard">
              <div className="ico">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <use href="#i-check" />
                </svg>
              </div>
              <div>
                <strong>নির্ভুল আবেদন</strong>
                <p>
                  ফরম সাবমিট করার আগে প্রতিটি তথ্য গ্রাহককে দেখিয়ে নিশ্চিত করা
                  হয়।
                </p>
              </div>
            </div>

            <div className="glowcard">
              <div className="ico">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <use href="#i-bolt" />
                </svg>
              </div>
              <div>
                <strong>দ্রুত ডেলিভারি</strong>
                <p>
                  আবেদন, প্রিন্ট, স্ক্যান ও পেমেন্ট একই সাথে সম্পন্ন করা হয়।
                </p>
              </div>
            </div>

            <div className="glowcard">
              <div className="ico">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <use href="#i-taka" />
                </svg>
              </div>
              <div>
                <strong>স্বচ্ছ সার্ভিস চার্জ</strong>
                <p>
                  কাজ শুরুর আগেই সরকারি ফি ও সার্ভিস চার্জ জানিয়ে দেওয়া হয়।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
