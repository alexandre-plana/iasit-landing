import { explainers, steps } from "@/data/landing-data";

export function ExplainersSection() {
  return (
    <section id="explainers" className="explainers">
      {explainers.map((explainer) => (
        <article className="explainer-panel" key={explainer.key}>
          <div className="explainer-panel__badge">
            <span className={`explainer-panel__dot explainer-panel__dot--${explainer.key}`} />
            <span className="explainer-panel__label">{steps[explainer.key].label}</span>
          </div>
          <h2 className="explainer-panel__title">{explainer.title}</h2>
          <p className="explainer-panel__desc">{explainer.desc}</p>
          <div className="explainer-panel__items">
            {explainer.items.map((item) => (
              <div className="explainer-panel__item" key={item}>{item}</div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
