import { useState } from 'react'
import './App.css'
import heroObjectImage from './assets/hero-object.png'
import giftFinderImage from './assets/gift-finder.png'

const skills = [
  { name: 'HTML', description: '시맨틱 구조와 접근성을 고려한 마크업', level: 90 },
  { name: 'CSS', description: '반응형 레이아웃과 인터랙션 스타일링', level: 85 },
  { name: 'JavaScript', description: '동적인 사용자 경험을 구현하는 언어', level: 80 },
  { name: 'React', description: '컴포넌트 기반의 웹 인터페이스 개발', level: 85 },
  { name: 'Vite', description: '빠른 개발 환경과 프로젝트 구성', level: 75 },
  { name: 'Figma', description: 'UI/UX 디자인과 화면 설계', level: 80 },
  { name: 'Git', description: '버전 관리와 협업을 위한 도구', level: 75 },
  { name: 'GitHub', description: '코드 공유와 프로젝트 협업 플랫폼', level: 75 },
]

const projects = [
  {
    title: 'GIFT FINDER',
    description:
      '선물 받을 사람과 상황, 예산 등을 고려해 어울리는 선물을 추천하는 웹사이트입니다. 사용자가 원하는 조건을 선택하면 상황에 맞는 선물 정보를 확인할 수 있도록 제작했습니다.',
    image: 'project-image-portfolio',
    imageSource: giftFinderImage,
    skills: ['React', 'CSS', 'Vite'],
    demo: 'https://wntjrfks32-a11y.github.io/GIFT-FINDER/',
    github: 'https://github.com/wntjrfks32-a11y/GIFT-FINDER.git',
  },
  {
    title: 'Shopping Web App',
    description: '상품 탐색부터 장바구니까지 편리한 쇼핑 경험을 제공하는 웹 애플리케이션입니다.',
    image: 'project-image-shopping',
    skills: ['JavaScript', 'React', 'UI/UX'],
    demo: null,
    github: null,
  },
  {
    title: 'Movie Search App',
    description: '원하는 영화를 빠르게 찾고 정보를 확인할 수 있는 검색 서비스입니다.',
    image: 'project-image-movie',
    skills: ['React', 'API', 'CSS'],
    demo: null,
    github: null,
  },
]

const experiences = [
  {
    year: '2026',
    title: 'React Frontend Project',
    description: 'React와 Vite를 활용한 웹 애플리케이션 제작',
  },
  {
    year: '2025',
    title: 'UI/UX Design Project',
    description: 'Figma를 활용한 웹앱 UI/UX 기획 및 디자인',
  },
  {
    year: '2024',
    title: 'Web Publishing',
    description: 'HTML, CSS, JavaScript 기반 반응형 웹 제작',
  },
]

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <div className="portfolio-site">
      <header className="site-header" id="header">
        <div className="container header-content">
          <a className="site-logo" href="#hero">
            <span className="logo-mark" aria-hidden="true">S</span>
            <span className="logo-text">SEOKRAN PORTFOLIO</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span className="menu-toggle-line"></span>
            <span className="menu-toggle-line"></span>
            <span className="menu-toggle-line"></span>
          </button>
          <nav
            className={`site-navigation ${isMenuOpen ? 'is-open' : ''}`}
            id="primary-navigation"
            aria-label="주요 메뉴"
          >
            <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>
      <main className="site-main">
        <section className="portfolio-section hero-section" id="hero">
          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow">CREATIVE PORTFOLIO</p>
            <h1 className="hero-title">
                    디자인과 기술로<br />
                   새로운 경험을 만듭니다.
                  </h1>
              <p className="hero-description">
                아이디어를 구체적인 디자인과 웹사이트로 구현하며,
                새로운 가능성을 만들어가는 주석란입니다.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  프로젝트 보기
                </a>
                <a className="button button-secondary" href="#contact">
                  연락하기
                </a>
              </div>
            </div>
            <div className="hero-visual">
             <img
             className="hero-object-image"
            src={heroObjectImage}
             alt="크리에이티브 포트폴리오 3D 오브젝트"
             />
             </div>
          </div>
        </section>

        <section className="portfolio-section about-section" id="about">
          <div className="about-content">
            <div className="about-introduction">
              <h2 className="section-title">ABOUT ME</h2>
              <p className="about-description">
                새로운 기술을 배우고 실제 결과물로 구현하는 것을 좋아하는 프론트엔드
                개발자입니다. UI/UX 디자인부터 React 기반 웹 개발까지 사용자 관점에서
                고민하며 작업합니다.
              </p>
            </div>

            <div className="about-profile-card">
              <dl className="profile-details">
                <div className="profile-detail">
                  <dt>Name</dt>
                  <dd>주석란</dd>
                </div>
                <div className="profile-detail">
                  <dt>Position</dt>
                  <dd>Frontend Developer</dd>
                </div>
                <div className="profile-detail">
                  <dt>Focus</dt>
                  <dd>React / UI·UX / AI</dd>
                </div>
                <div className="profile-detail">
                  <dt>Location</dt>
                  <dd>Seoul, Korea</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="portfolio-section skills-section" id="skills">
          <div className="skills-content">
            <h2 className="section-title">SKILLS</h2>
            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-description">{skill.description}</p>
                  <div className="skill-level">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-label={`${skill.name} 숙련도`}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow={skill.level}
                    >
                      <span className={`progress-fill progress-fill-${skill.level}`}></span>
                    </div>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="projects">
          <h2 className="section-title">프로젝트</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div
                  className={`project-image ${project.image}`}
                  role="img"
                  aria-label={`${project.title} 프로젝트 이미지`}
                >
                  {project.imageSource ? (
                    <img src={project.imageSource} alt="" />
                  ) : (
                    <span>{project.title}</span>
                  )}
                </div>
                <div className="project-card-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-technologies" aria-label="사용 기술">
                    {project.skills.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    {project.demo ? (
                      <a
                        className="button button-primary"
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        프로젝트 보기
                      </a>
                    ) : (
                      <span className="button button-primary button-disabled" aria-disabled="true">
                        프로젝트 보기 준비 중
                      </span>
                    )}
                    {project.github ? (
                      <a
                        className="button button-secondary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    ) : (
                      <span className="button button-secondary button-disabled" aria-disabled="true">
                        GitHub 준비 중
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section experience-section" id="experience">
          <div className="experience-content">
            <h2 className="section-title">EXPERIENCE</h2>
            <div className="timeline">
              {experiences.map((experience) => (
                <article className="timeline-item" key={`${experience.year}-${experience.title}`}>
                  <div className="timeline-marker" aria-hidden="true"></div>
                  <time className="timeline-year">{experience.year}</time>
                  <div className="timeline-card">
                    <h3 className="timeline-title">{experience.title}</h3>
                    <p className="timeline-description">{experience.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section contact-section" id="contact">
          <div className="contact-content">
            <div className="contact-introduction">
              <h2 className="section-title">LET'S WORK TOGETHER</h2>
              <p className="contact-description">
                프로젝트와 협업에 관심이 있으시면 언제든지 연락해주세요.
              </p>
              <address className="contact-links">
                <a href="mailto:hello@example.com">
                  <span>Email</span>
                  hello@example.com
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <span>GitHub</span>
                  github.com
                </a>
              </address>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">이름</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="이름을 입력해주세요"
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">이메일</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="message">메시지</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="메시지를 입력해주세요"
                ></textarea>
              </div>
              <button type="submit">메시지 보내기</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-content">
          <p>© 2026 JIAE Portfolio. All Rights Reserved.</p>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="mailto:hello@example.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
