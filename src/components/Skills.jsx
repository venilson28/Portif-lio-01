import { useState } from 'react';
import './Skills.css';

const Skills = () => {
  // Estado único para controlar qual card está ativo (apenas 1 por vez)
  const [activeSkill, setActiveSkill] = useState(null);

  // Alterna entre abrir a nova skill ou fechar se clicar na mesma
  const toggleSkill = (skillName) => {
    setActiveSkill(activeSkill === skillName ? null : skillName);
  };

  return (
    <div className="skills">
      <div className="titulo">
        <p>02</p>
        <div className="linha-decorativa"></div>
        <p>o que eu sei fazer</p>
      </div>

      <h1>Minha skill tree.</h1>

      <div className="container-tecnologia">
        {/* HTML */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'html' ? 'active' : ''}`}
            onClick={() => toggleSkill('html')}
          >
            HTML <span>{activeSkill === 'html' ? '>' : 'v'}</span>
          </button>

          {activeSkill === 'html' && (
            <div className="skill-body">
              <div className="components"><p>Formulários</p></div>
              <div className="components"><p>Tabelas</p></div>
              <div className="components"><p>Acessibilidade</p></div>
              <div className="components"><p>Semântica</p></div>
              <div className="components"><p>SEO básico</p></div>
            </div>
          )}
        </div>

        {/* CSS */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'css' ? 'active' : ''}`}
            onClick={() => toggleSkill('css')}
          >
            CSS <span>{activeSkill === 'css' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'css' && (
            <div className="skill-body">
              <div className="components"><p>Flexbox / Grid</p></div>
              <div className="components"><p>Responsividade</p></div>
              <div className="components"><p>Animações</p></div>
            </div>
          )}
        </div>

        {/* JavaScript */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'js' ? 'active' : ''}`}
            onClick={() => toggleSkill('js')}
          >
            JavaScript <span>{activeSkill === 'js' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'js' && (
            <div className="skill-body">
              <div className="components"><p>ES6+</p></div>
              <div className="components"><p>DOM & Eventos</p></div>
              <div className="components"><p>Fetch / Async</p></div>
            </div>
          )}
        </div>

        {/* React */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'react' ? 'active' : ''}`}
            onClick={() => toggleSkill('react')}
          >
            React <span>{activeSkill === 'react' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'react' && (
            <div className="skill-body">
              <div className="components"><p>Hooks</p></div>
              <div className="components"><p>Componentização</p></div>
              <div className="components"><p>State Management</p></div>
            </div>
          )}
        </div>

        {/* Next.js */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'next' ? 'active' : ''}`}
            onClick={() => toggleSkill('next')}
          >
            Next.js <span>{activeSkill === 'next' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'next' && (
            <div className="skill-body">
              <div className="components"><p>SSR / SSG</p></div>
              <div className="components"><p>App Router</p></div>
            </div>
          )}
        </div>

        {/* Qualidade de Software */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'qa' ? 'active' : ''}`}
            onClick={() => toggleSkill('qa')}
          >
            Qualidade de Software <span>{activeSkill === 'qa' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'qa' && (
            <div className="skill-body">
              <div className="components"><p>Clean Code</p></div>
              <div className="components"><p>Testes Básicos</p></div>
            </div>
          )}
        </div>

        {/* DevTools */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'devtools' ? 'active' : ''}`}
            onClick={() => toggleSkill('devtools')}
          >
            DevTools <span>{activeSkill === 'devtools' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'devtools' && (
            <div className="skill-body">
              <div className="components"><p>Git / GitHub</p></div>
              <div className="components"><p>Vite</p></div>
              <div className="components"><p>NPM</p></div>
            </div>
          )}
        </div>

        {/* Extras */}
        <div className="tecnologias">
          <button
            className={`skill-header ${activeSkill === 'extras' ? 'active' : ''}`}
            onClick={() => toggleSkill('extras')}
          >
            Extras <span>{activeSkill === 'extras' ? '▲' : '▼'}</span>
          </button>

          {activeSkill === 'extras' && (
            <div className="skill-body">
              <div className="components"><p>Figma</p></div>
              <div className="components"><p>UI/UX Básico</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Skills;