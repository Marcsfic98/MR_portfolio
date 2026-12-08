import { FaDownload, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import type { IconType } from "react-icons";
import "../../index.css";
import "./home.css";

// Mantenha estes dados iguais no LinkedIn e no currículo.
const EMAIL = "marcsfic98@gmail.com";
// Copie o PDF novo para public/cv/ com este nome.
const CV_URL = "/cv/Curriculo-Marcos-Alexandre-Frontend.pdf";

const SOCIALS: { href: string; label: string; Icon: IconType; external: boolean }[] = [
  { href: "https://www.linkedin.com/in/marcsfic/", label: "LinkedIn", Icon: FaLinkedinIn, external: true },
  { href: "https://github.com/Marcsfic98", label: "GitHub", Icon: FaGithub, external: true },
  { href: `mailto:${EMAIL}`, label: "Enviar e-mail", Icon: IoMdMail, external: false },
  { href: "https://www.instagram.com/marcos_ribeiro.ts/", label: "Instagram", Icon: FaInstagram, external: true },
];

// Provas rápidas no lugar dos números de conexões/commits/repositórios.
const HIGHLIGHTS = [
  { title: "Bloom Health", text: "Front-end Jr desde 02/2026" },
  { title: "Serviços Já", text: "Líder técnico, pré-incubação no Senac" },
  { title: "Charmaker Senac", text: "MVP selecionado para exibição institucional" },
];

export function Home() {
  return (
    <article className="container">
      <div className="content">
        <h1 data-aos="fade-up">
          Olá, sou <span className="txt-gradient">Marcos Alexandre Ribeiro</span>
        </h1>

        <h2 className="role" data-aos="fade-up">
          Desenvolvedor Front-end Jr | React • TypeScript • Next.js • NestJS
        </h2>

        <p className="status" data-aos="fade-up">
          Recife, PE · Aberto a vagas de Front-end e Full Stack
        </p>

        <div className="lead" data-aos="fade-up">
          <p>
            Front-end Jr na <strong>Bloom Health</strong> desde fev/2026, criando as
            interfaces do Bloomhealth Clinic, um software de gestão para clínicas,
            com React, TypeScript e Tailwind CSS.
          </p>
          <p>
            Também desenvolvo back-ends com NestJS e Node.js e apps com React Native.
            Vim da infraestrutura de redes, o que me dá uma visão forte de
            performance, troubleshooting e consumo de APIs.
          </p>
          <p>
            Lidero tecnicamente o <strong>Serviços Já</strong>, projeto selecionado
            para a pré-incubação do Senac I.de.i.as, e curso Análise e
            Desenvolvimento de Sistemas (conclusão em 2027).
          </p>
        </div>

        <ul className="highlights" data-aos="fade-up">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="highlight">
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </li>
          ))}
        </ul>

        <div className="menu_container" data-aos="fade-up">
          <a className="btn_project" href="#projects-section">
            Ver projetos
          </a>
          <a className="btn_cv" href={CV_URL} download>
            <FaDownload aria-hidden="true" style={{ marginRight: "8px" }} />
            Baixar CV
          </a>
        </div>

        <div className="buttons_container" data-aos="fade-up">
          {SOCIALS.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              className="btn"
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
