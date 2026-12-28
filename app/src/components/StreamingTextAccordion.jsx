import { useEffect, useId, useState } from "react";
import "../styles/streaming-accordion.css";

export default function StreamingTextAccordion({
  items = [],
  defaultOpenIndex = null,
  charDelay = 18,
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const [texts, setTexts] = useState({});
  const [streamingIndex, setStreamingIndex] = useState(null);
  const baseId = useId();

  const activeAnswer =
    openIndex !== null ? (items[openIndex]?.answer ?? "") : "";

  useEffect(() => {
    if (openIndex === null || !activeAnswer) {
      setStreamingIndex(null);
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setStreamingIndex(null);
      setTexts((prev) => ({ ...prev, [openIndex]: activeAnswer }));
      return;
    }

    setStreamingIndex(openIndex);
    setTexts((prev) => ({ ...prev, [openIndex]: "" }));

    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setTexts((prev) => ({
        ...prev,
        [openIndex]: activeAnswer.slice(0, count),
      }));
      if (count >= activeAnswer.length) {
        window.clearInterval(timer);
        setStreamingIndex((prev) => (prev === openIndex ? null : prev));
      }
    }, charDelay);

    return () => window.clearInterval(timer);
  }, [openIndex, activeAnswer, charDelay]);

  const toggle = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setTexts((prev) => ({ ...prev, [index]: "" }));
      setOpenIndex(index);
    }
  };

  return (
    <div className="stream-accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isStreaming = isOpen && streamingIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        const text = texts[index] ?? "";

        return (
          <div
            key={item.id ?? index}
            className={`stream-accordion-item${isOpen ? " is-open" : ""}`}
          >
            <button
              type="button"
              id={triggerId}
              className="stream-accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
            >
              <span className="stream-accordion-question">{item.question}</span>
              <span className="stream-accordion-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className="stream-accordion-panel"
            >
              <div className="stream-accordion-panel-inner">
                {isOpen ? (
                  <p className="stream-accordion-answer">
                    {text}
                    {isStreaming && (
                      <span
                        className="stream-accordion-caret"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
