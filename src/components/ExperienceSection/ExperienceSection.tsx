import "./Experience.css";

type ExperienceType = "work" | "project" | "education";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  type: ExperienceType;
  current?: boolean;
  description: string[];
  skills: string[];
}

// Rótulos em português (antes apareciam "work", "education", "freelance"...).
const TYPE_LABEL: Record<ExperienceType, string> = {
  work: "Trabalho",
  project: "Projeto",
  education: "Formação",
};

// Ordem: do mais recente para o mais antigo, como em um currículo.
const experiences: Experience[] = [
  {
    id: 1,
    title: "Analista de Sistemas Jr (Front-end)",
    company: "Bloom Health",
    period: "Fev 2026 — Presente",
    type: "work",
    current: true,
    description: [
      "Desenvolvo o front-end do Bloomhealth Clinic, software de gestão para clínicas multidisciplinares, com React, TypeScript e Tailwind CSS.",
      "Transformo layouts do Figma em componentes escaláveis, reutilizáveis e responsivos, com foco em UX/UI e performance.",
      "Integro as interfaces às APIs do sistema e aplico Clean Code e componentização para manter o código sustentável.",
    ],
    skills: ["React", "TypeScript", "Tailwind CSS", "Figma", "REST APIs", "Clean Code"],
  },
  {
    id: 2,
    title: "Líder Técnico e Dev Front-end",
    company: "Serviços Já · Senac I.de.i.as",
    period: "Abr 2025 — Presente",
    type: "project",
    current: true,
    description: [
      "Plataforma de contratação de serviços domésticos, selecionada para a pré-incubação da Incubadora I.de.i.as (Senac).",
      "Liderei a parte técnica com Scrum e a arquitetura do front-end em React, com geolocalização (Leaflet e Google Maps) e dashboard de métricas.",
      "Integração assíncrona com APIs de IA e banco PostgreSQL.",
    ],
    skills: ["React", "JavaScript", "MUI", "Leaflet", "PostgreSQL", "Scrum"],
  },
  {
    id: 3,
    title: "Bootcamp Full Stack JavaScript",
    company: "Generation Brasil",
    period: "Nov 2025 — Mar 2026",
    type: "education",
    description: [
      "480h de formação com participação em 3 ecossistemas completos (back-end e front-end), em equipes multidisciplinares com Scrum.",
      "3 back-ends com NestJS e TypeScript, integrados a bancos SQL via TypeORM.",
      "Projeto Nutrigo: delivery de alimentação saudável com React, TypeScript, Tailwind e Jest.",
    ],
    skills: ["NestJS", "TypeScript", "React", "TypeORM", "Jest", "Scrum"],
  },
  {
    id: 4,
    title: "Bootcamp Full Stack JavaScript",
    company: "Escola Atlântico Avanti",
    period: "Jan 2026 — Mar 2026",
    type: "education",
    description: [
      "Simulação de ambiente real de trabalho, com sprints semanais e revisão de código.",
      "Implementação de autenticação com JWT e gestão de bancos de dados relacionais.",
    ],
    skills: ["Node.js", "Prisma", "PostgreSQL", "JWT", "Code Review"],
  },
  {
    id: 5,
    title: "Técnico de Redes",
    company: "Tecnomulti",
    period: "Ago 2023 — Mai 2025",
    type: "work",
    description: [
      "Instalação, configuração e manutenção de infraestrutura de redes, com cabeamento estruturado e diagnóstico de falhas em ambientes críticos.",
      "Promovido do atendimento B2C para a operação corporativa (B2B) por desempenho técnico, com contato direto com clientes e gestores de TI.",
      "Visão sistêmica de redes que hoje uso para otimizar o consumo de APIs e a performance no front-end.",
    ],
    skills: ["Redes", "Cabeamento estruturado", "Troubleshooting", "Atendimento B2B"],
  },
];

const TimeSection = () => {
  return (
    <section className="experience-section" id="experience">
      <p className="section-subtitle">Carreira & Evolução</p>
      <h2 className="section-title">Minha Experiência</h2>

      <ol className="timeline-container">
        {experiences.map((exp) => (
          <li
            className={`timeline-item ${exp.type}${exp.current ? " current" : ""}`}
            key={exp.id}
          >
            <div className="timeline-dot" aria-hidden="true"></div>
            <div className="timeline-date">{exp.period}</div>

            <div className="timeline-content glass-card">
              <span className={`exp-type-tag ${exp.type}`}>
                {exp.current ? "Atual" : TYPE_LABEL[exp.type]}
              </span>
              <h3>{exp.title}</h3>
              <h4 className="company-name">{exp.company}</h4>

              <ul className="exp-description">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="exp-skills">
                {exp.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="exp-cta">
        <p>
          Aberto a vagas de <strong>Desenvolvedor Front-end ou Full Stack</strong>{" "}
          (React, TypeScript, Next.js e NestJS).
        </p>
        {/* Troque "#contact" pelo id da sua seção de contato */}
        <a className="exp-cta-link" href="#contato">
          Vamos conversar
        </a>
      </div>
    </section>
  );
};

export default TimeSection;
