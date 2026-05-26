import Head from 'next/head'
import { useEffect, useState } from 'react'

const projectsData = [
  {
    id: 1,
    title: '광고 자동입찰 플랫폼 개발 및 운영',
    tags: ['RabbitMQ', 'REST API', 'PostgreSQL', 'Docker', 'Azure Container Apps'],
    meta: '네이버, 11번가, G마켓, 옥션, 구글 등 광고 플랫폼과 연동되는 자동입찰 기반 광고 솔루션 개발 및 운영',
    details: [
      { label: '담당 역할', text: '광고 자동입찰 프로세스 개발, 광고 데이터 수집 및 처리 시스템 개발, 광고주 대상 부가 서비스 개발, API 서비스 개발 및 운영, 스케줄러 기반 작업 처리 시스템 운영' },
      { label: '주요 성과', text: 'RabbitMQ 기반 비동기 처리 구조 운영 및 대행사별 Queue 분리 구조 적용<br/>키워드 단위 병렬 입찰 처리로 대량 작업 처리 안정성 확보' },
      { label: '주요 성과', text: '키워드 단위 병렬 입찰 처리로 대량 작업 처리 안정성 확보' },
      { label: '주요 성과', text: '광고 플랫폼별 연동 구조 운영/유지보수 및 장기 운영 서비스 안정화와 기능 확장 수행' }
    ]
  },
  {
    id: 2,
    title: 'RabbitMQ 기반 비동기 처리 시스템 운영',
    tags: ['RabbitMQ', 'Thread Pool', 'Async Processing'],
    meta: '광고 자동입찰 및 알림/수집 작업 처리를 위한 Queue 기반 비동기 시스템 운영',
    details: [
      { label: '담당 역할', text: '대행사별 Queue 운영, Thread Pool 기반 병렬 처리, Queue 적체 및 작업 재처리 관리, Delay Queue 기반 재시도 처리 운영' },
      { label: '트러블 슈팅', text: '광고 키워드 단위 병렬 처리 및 다수 광고 계정의 동시 입찰 처리 수행' },
      { label: '트러블 슈팅', text: 'Queue 적체 발생 시 원인 분석 및 작업 분산 처리' },
      { label: '트러블 슈팅', text: '비공식 API 호출 시 429(Too Many Requests) / 401(Unauthorized) 대응 로직 운영' },
      { label: '주요 성과', text: '대량 작업 처리 안정성 확보, 비동기 기반 처리 구조 운영 안정화, 작업 실패 시 재처리 및 장애 대응 체계 구축' }
    ]
  },
  {
    id: 3,
    title: '.NET Framework → Java/Linux 전환 프로젝트',
    tags: ['Java', 'Spring Boot', 'Linux', 'Docker', 'PostgreSQL'],
    meta: '기존 Windows/.NET Framework 기반 광고 솔루션을 Java/Linux 기반 구조로 전환',
    highlight: {
      title: '전환 배경',
      items: [
        'CPU 사용량 증가로 인한 서버 증설 비용 증가',
        '메모리 사용 한계 및 재부팅 이슈 발생',
        '.NET Framework 유지보수 한계 및 라이선스 이슈 대응'
      ]
    },
    details: [
      { label: '담당 역할', text: 'Java 기반 신규 서비스 개발 및 기존 기능 마이그레이션, PostgreSQL 기반 운영 환경 전환, JWT 기반 인증 구조 적용, Docker 기반 배포 및 Azure Container Apps 환경 운영' },
      { label: '주요 성과', text: 'Linux 기반 운영 환경 전환을 통한 빌드/배포 속도 개선, 서비스 경량화 및 운영 리소스 사용량 감소로 서버 운영 비용 절감, 유지보수 효율 및 확장성 대폭 개선' }
    ]
  }
]

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      let current = 'hero'

      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id')
        }
      })

      // 최하단 도달 시 Contact 섹션 활성화 처리
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = 'contact'
      }

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Head>
        <title>EunHye Lee | Backend Developer Portfolio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <nav>
        <div className="container nav-content">
          <div className="logo">EunHye Lee<span>.</span></div>
          <div className="nav-links">
            <a href="#hero" className={activeSection === 'hero' ? 'active' : ''}>Intro</a>
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Core Skills</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
            <a href="#devops" className={activeSection === 'devops' ? 'active' : ''}>DevOps</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Section 1: Hero */}
        <section id="hero" className="hero container">
          <div className="hero-text">
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Backend / Solution Developer | EunHye Lee</h2>
            <h1>광고 자동입찰 기반 마케팅 플랫폼의 개발 및 운영 경험한<br /> <span>10년 차 백엔드 개발자입니다.</span></h1>
            <p>2016년 웹 홈페이지 제작을 시작으로, 2018년부터 광고 솔루션 개발에 참여하여 서비스 초기 구축부터 운영 및 고도화까지 전반적인 개발 업무를 수행했습니다. 실서비스 운영 환경에서 병렬 처리, Queue 운영, 컨테이너 기반 배포, 클라우드 환경 전환, 장애 대응 및 운영 안정화 경험을 중심으로 개발을 진행해왔습니다.</p>
            
            <div className="action-buttons" style={{ justifyContent: 'flex-start', marginTop: '2rem', marginBottom: 0 }}>
              <a href="https://pacific-mandrill-20a.notion.site/a1dba0c255c183a7a4c681baf869796e?pvs=25" className="btn btn-primary" target="_blank" rel="noreferrer">상세 노션 경력기술서 보기</a>
              <a href="https://github.com/e87895131-source" className="btn btn-secondary" target="_blank" rel="noreferrer">GitHub 아카이브 가기</a>
            </div>
          </div>
          <div className="scroll-indicator">↓</div>
        </section>

        {/* Section 2: Core Skills */}
        <section id="skills" className="container">
          <h2 className="section-title">Core <span>Skills</span></h2>
          
          <ul className="core-skills-list">
            <li>광고 자동입찰 플랫폼 개발 및 운영 경험</li>
            <li>RabbitMQ 기반 비동기/병렬 처리 경험</li>
            <li>대량 키워드 입찰 처리 시스템 운영 경험</li>
            <li>레거시 시스템 현대화 경험<br/>(.NET → Java, Windows VM → Linux/Docker/Cloud)</li>
            <li>Linux 및 컨테이너 기반 운영 경험</li>
            <li>실서비스 운영 및 장애 대응 경험</li>
            <li>장기 운영 서비스 안정화 및 기능 확장 경험</li>
          </ul>

          <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Tech <span>Stack</span></h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Language & Database</h3>
              <ul>
                <li><strong>Java, C#</strong></li>
                <li><strong>PostgreSQL, MSSQL</strong></li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Frontend & Backend</h3>
              <ul>
                <li><strong>Vue.js, Razor, Thymeleaf, Chart.js</strong></li>
                <li><strong>Spring Boot, JPA, REST API</strong></li>
                <li><strong>.NET Framework, ASP.NET Core</strong></li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Infra & Messaging</h3>
              <ul>
                <li><strong>Docker, Azure Container Apps, Jenkins</strong></li>
                <li><strong>Linux, Windows Server</strong></li>
                <li><strong>RabbitMQ</strong></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Key Projects */}
        <section id="projects" className="container">
          <h2 className="section-title">Key <span>Projects</span></h2>
          <div className="projects-container">
            {projectsData.map(project => (
              <div 
                key={project.id} 
                className="project-card clickable" 
                onClick={() => setSelectedProject(project)}
              >
                <h3>{project.title}</h3>
                <div className="project-tags">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <p className="project-meta">{project.meta}</p>
                <div style={{ color: 'var(--accent-color)', marginTop: '1rem', fontWeight: 600 }}>상세 보기 →</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: DevOps */}
        <section id="devops" className="container">
          <h2 className="section-title">Infrastructure & <span>DevOps</span></h2>
          
          <div className="devops-flow">
            <div className="flow-step">
              <strong>Jenkins</strong>
              <span>초기 배포 운영</span>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <strong>Docker Image Build</strong>
              <span>배포 구조 고도화</span>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <strong>Azure Container Apps</strong>
              <span>컨테이너 운영 환경 구축<br/>(DevOps Pipeline 관리 및 릴리즈 진행)</span>
            </div>
          </div>

          <ul className="devops-list">
            <li>운영 로그 분석 및 장애 대응 수행</li>
            <li>Queue 적체 및 작업 실패 원인 분석</li>
            <li>비공식 API 연동 시 예외 처리 및 재시도 로직 자산화</li>
            <li>실서비스 환경에서의 운영 안정화 및 구조 개선 지속 수행</li>
          </ul>
        </section>

        {/* Section 5: Footer */}
        <section id="contact" className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Contact <span>Me</span></h2>
          
          <p className="contact-message">"장기 운영 서비스의 안정화와 대용량 비동기 처리에 강한 시니어 백엔드 솔루션 개발자입니다."</p>
          
          <div className="action-buttons">
            <a href="https://pacific-mandrill-20a.notion.site/a1dba0c255c183a7a4c681baf869796e?pvs=25" className="btn btn-primary" target="_blank" rel="noreferrer">상세 노션 경력기술서 보기</a>
            <a href="https://github.com/e87895131-source" className="btn btn-secondary" target="_blank" rel="noreferrer">GitHub 아카이브 가기</a>
          </div>

          <footer>
            <div className="footer-links">
              <a href="mailto:e87895131@gmail.com">e87895131@gmail.com</a>
              <a href="https://pacific-mandrill-20a.notion.site/a1dba0c255c183a7a4c681baf869796e?pvs=25">LinkedIn Profile</a>
            </div>
            <div className="footer-copyright">
              &copy; {new Date().getFullYear()} EunHye Lee. Senior Backend Developer. All rights reserved.
            </div>
          </footer>
        </section>
      </main>

      {/* Project Modal */}
      <div className={`modal-overlay ${selectedProject ? 'open' : ''}`} onClick={() => setSelectedProject(null)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedProject(null)}>×</button>
          
          {selectedProject && (
            <>
              <h3 style={{ fontSize: '2rem', color: 'var(--accent-color)', marginBottom: '1rem', paddingRight: '2rem' }}>
                {selectedProject.title}
              </h3>
              
              <div className="project-tags" style={{ marginBottom: '2rem' }}>
                {selectedProject.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>

              {selectedProject.highlight && (
                <div className="highlight-box">
                  <h4>{selectedProject.highlight.title}</h4>
                  <ul>
                    {selectedProject.highlight.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <ul className="arch-list" style={{ marginTop: '2rem' }}>
                {selectedProject.details.map((detail, idx) => (
                  <li key={idx}><strong>{detail.label}:</strong> {detail.text}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </>
  )
}
