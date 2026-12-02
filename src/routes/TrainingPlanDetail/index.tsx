import { Link, useParams } from "react-router-dom";

import { trainingPlans } from "../../data/trainingPlans";
import "./styles.css";

export default function TrainingPlanDetail() {
  const { planSlug } = useParams();
  const plan = trainingPlans.find((item) => item.slug === planSlug);

  if (!plan) {
    return (
      <main className="training-plan-detail">
        <section className="training-plan-detail__not-found">
          <p className="training-plan-detail__eyebrow">CONSULTORIA ONLINE</p>
          <h1>Este plano não foi encontrado.</h1>
          <Link to="/consultoria/treinamento" className="training-plan-detail__button">
            Conhecer os planos
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="training-plan-detail">
      <nav className="training-plan-detail__breadcrumb" aria-label="Navegação">
        <Link to="/consultoria">Consultoria</Link>
        <span aria-hidden="true">/</span>
        <Link to="/consultoria/treinamento">Treinamento online</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{plan.name}</span>
      </nav>

      <section className="training-plan-detail__hero">
        <div className="training-plan-detail__hero-copy">
          <p className="training-plan-detail__eyebrow">
            PLANO {plan.number} · CONSULTORIA ONLINE
          </p>
          <h1>{plan.name}<span>.</span></h1>
          <p className="training-plan-detail__summary">{plan.summary}</p>
          <div className="training-plan-detail__actions">
            <Link
              to={`/consultoria/treinamento?plano=${encodeURIComponent(plan.name)}#interesse`}
              className="training-plan-detail__button"
            >
              Quero conversar sobre este plano
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/consultoria/treinamento#planos" className="training-plan-detail__text-link">
              Comparar os planos
            </Link>
          </div>
        </div>

        <aside className="training-plan-detail__duration">
          <span className="training-plan-detail__duration-label">PERÍODO CONTRATADO</span>
          <strong>30 dias</strong>
          <p>A contagem começa na entrega do seu planejamento de treino.</p>
          <div className="training-plan-detail__duration-divider" />
          <span className="training-plan-detail__duration-label">RENOVAÇÃO</span>
          <p>Somente mediante sua confirmação. Não há renovação automática.</p>
        </aside>
      </section>

      <section className="training-plan-detail__section">
        <div className="training-plan-detail__section-heading">
          <p className="training-plan-detail__eyebrow">PARA QUEM É</p>
          <h2>Um formato que combina com seu momento.</h2>
        </div>
        <p className="training-plan-detail__ideal">{plan.idealFor}</p>
      </section>

      <section className="training-plan-detail__section">
        <div className="training-plan-detail__section-heading">
          <p className="training-plan-detail__eyebrow">O QUE ESTÁ INCLUÍDO</p>
          <h2>Seu treinamento, com clareza sobre cada entrega.</h2>
        </div>
        <ul className="training-plan-detail__features">
          {plan.features.map((feature) => (
            <li key={feature}>
              <span aria-hidden="true">↗</span>
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section className="training-plan-detail__routine">
        <div>
          <p className="training-plan-detail__eyebrow">COMO FUNCIONA O CONTATO</p>
          <h2>Uma rotina de acompanhamento definida desde o início.</h2>
        </div>
        <p>{plan.cadence}</p>
      </section>

      <section className="training-plan-detail__section training-plan-detail__section--boundaries">
        <div className="training-plan-detail__section-heading">
          <p className="training-plan-detail__eyebrow">TRANSPARÊNCIA</p>
          <h2>O formato também deixa claros os limites.</h2>
        </div>
        <ul className="training-plan-detail__boundaries">
          {plan.boundaries.map((boundary) => (
            <li key={boundary}>{boundary}</li>
          ))}
        </ul>
      </section>

      <section className="training-plan-detail__closing">
        <p className="training-plan-detail__eyebrow">PRÓXIMO PASSO</p>
        <h2>Vamos entender se este plano faz sentido para você.</h2>
        <p>Envie seu interesse. Antes de começar, conversamos sobre seus objetivos, sua rotina e as condições do acompanhamento.</p>
        <Link
          to={`/consultoria/treinamento?plano=${encodeURIComponent(plan.name)}#interesse`}
          className="training-plan-detail__button"
        >
          Tenho interesse no {plan.name}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="training-plan-detail__other-plans" aria-label="Outros planos">
        <p className="training-plan-detail__eyebrow">OUTRAS FORMAS DE ACOMPANHAMENTO</p>
        <div className="training-plan-detail__other-grid">
          {trainingPlans
            .filter((item) => item.slug !== plan.slug)
            .map((item) => (
              <Link
                key={item.slug}
                to={`/consultoria/treinamento/${item.slug}`}
                className="training-plan-detail__other-card"
              >
                <span>{item.number}</span>
                <strong>{item.name}</strong>
                <span className="training-plan-detail__other-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
