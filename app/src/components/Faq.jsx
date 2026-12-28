import StreamingTextAccordion from "./StreamingTextAccordion.jsx";
import { serviceFaqItems } from "../data/serviceFaq.js";

export default function Faq() {
  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <p className="kicker">সাধারণ প্রশ্নোত্তর</p>
          <h2 className="display">জিজ্ঞাসা ও উত্তর</h2>
          <div className="divider">
            <i></i>
            <i></i>
          </div>
          <p>
            সেবা সম্পর্কে সাধারণ জিজ্ঞাসার উত্তর — বিস্তারিত জানতে সরাসরি কল বা
            মেসেজ করুন।
          </p>
        </div>

        <div className="faq-wrap">
          <StreamingTextAccordion
            items={serviceFaqItems}
            defaultOpenIndex={0}
          />
        </div>
      </div>
    </section>
  );
}
