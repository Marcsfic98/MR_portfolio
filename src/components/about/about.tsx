import { useEffect, useState } from "react";
import { FaCode, FaRegUser, FaRocket, FaSeedling, FaUsers } from "react-icons/fa";
import { RoughNotation, RoughNotationGroup } from "react-rough-notation";
import "../../index.css";
import "./about.css";

export function About() {
  // Os destaques desenhados à mão eram medidos enquanto a animação (AOS) ainda
  // movia o texto, e por isso saíam desalinhados. Agora só aparecem depois que
  // as fontes carregam e a animação termina.
  const [showNotes, setShowNotes] = useState(false);
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    let timer: number | undefined;
    let active = true;
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(() => {
      if (active) timer = window.setTimeout(() => setShowNotes(true), 900);
    });
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <article className="about_container">
      <p className="title">
        <FaRegUser aria-hidden="true" /> Sobre mim
      </p>
      <h2 data-aos="zoom-in" className="about_title">
        História, <span className="txt-gradient">Realizações</span> e Metas.
      </h2>

      <div data-aos="fade" className="about_content">
        <section className="txt_about">
          <RoughNotationGroup show={showNotes}>
            <p>
              Minha base técnica nasceu na infraestrutura de redes, o que me deu
              uma{" "}
              <RoughNotation
                type="box"
                color="#ff69b4"
                strokeWidth={2}
                padding={[2, 6]}
                animate={!reduceMotion}
              >
                mentalidade analítica
              </RoughNotation>{" "}
              para diagnosticar problemas. Não escrevo só código: entendo como o
              dado trafega e a arquitetura por trás dele. Essa transição me
              permitiu unir essa precisão à agilidade do ecossistema{" "}
              <strong>JavaScript e TypeScript</strong>.
            </p>

            <p>
              Hoje sou <strong>Analista de Sistemas Jr (Front-end) na Bloom Health</strong>,
              onde desenvolvo o Bloomhealth Clinic, um software de gestão para
              clínicas multidisciplinares. Transformo layouts do Figma em
              componentes escaláveis com <strong>React, TypeScript e Tailwind CSS</strong>{" "}
              e integro as telas às APIs do sistema.
            </p>

            <p>
              Em paralelo, atuo como{" "}
              <RoughNotation
                type="underline"
                color="#ff8c00"
                strokeWidth={2}
                multiline
                animate={!reduceMotion}
              >
                Líder Técnico no projeto Serviços Já
              </RoughNotation>
              , guiando o time desde a concepção até a pré-incubação no Senac
              I.de.i.as. No bootcamp Generation Brasil, construí back-ends com
              NestJS, TypeORM e SQL.
            </p>

            <p className="hiring_call">
              <FaRocket aria-hidden="true" color="#00d4ff" />{" "}
              <span>
                <strong>Estou em busca de uma vaga de Desenvolvedor Front-end ou Full Stack</strong>{" "}
                para aplicar Clean Code, testes automatizados (Jest) e foco em
                performance, com{" "}
                <RoughNotation
                  type="highlight"
                  color="rgba(138, 43, 226, 0.45)"
                  multiline
                  animate={!reduceMotion}
                >
                  entregas orientadas a valor
                </RoughNotation>
                .
              </span>
            </p>
          </RoughNotationGroup>
        </section>

        <aside data-aos="fade-left" className="cards_stack">
          <div className="card_glass">
            <div className="card_icon icon_yellow">
              <FaCode aria-hidden="true" size={26} />
            </div>
            <div className="card_info">
              <h3>Tech Stack</h3>
              <p>
                Experiência com{" "}
                <strong>React, TypeScript, Next.js, React Native, Node.js e NestJS</strong>.
                Foco em código testável, componentização e performance.
              </p>
            </div>
          </div>

          <div className="card_glass">
            <div className="card_icon icon_blue">
              <FaUsers aria-hidden="true" size={26} />
            </div>
            <div className="card_info">
              <h3>Liderança e Time</h3>
              <p>
                Liderança técnica no Serviços Já, metodologias ágeis (Scrum) e
                facilidade em traduzir requisitos de negócio em soluções
                técnicas.
              </p>
            </div>
          </div>

          <div className="card_glass">
            <div className="card_icon icon_green">
              <FaSeedling aria-hidden="true" size={26} />
            </div>
            <div className="card_info">
              <h3>Evolução Contínua</h3>
              <p>
                Da infraestrutura para o software: Senac/Serasa, dois bootcamps
                Full Stack JavaScript e graduação em Análise e Desenvolvimento
                de Sistemas (conclusão em 2027).
              </p>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
