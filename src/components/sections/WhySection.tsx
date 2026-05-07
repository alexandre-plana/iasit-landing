import { whyCards } from "@/data/landing-data";

export function WhySection() {
  return (
    <section id="why" className="why">
      <div>
        <h2 className="why__title">Structure the work. Keep the evidence.</h2>
        <p className="why__body">
          AI coding sessions produce a lot — code, decisions, corrections, lessons. Without a dedicated control plane,
          it all disperses into chat history and informal notes. iasit makes each step explicit and traceable.
        </p>
      </div>
      <div className="why__cards">
        {whyCards.map(([num, title, desc]) => (
          <div className="why-card" key={num}>
            <div className="why-card__num">{num}</div>
            <div>
              <div className="why-card__title">{title}</div>
              <div className="why-card__desc">{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
