import { useEffect, useState } from 'react'
import { profile, projects } from './data/projects.js'

/**
 * 개별 결과물 카드를 렌더링합니다.
 * 상위 3개(초기 뷰포트) 이미지는 즉시 로딩하고, 첫 번째 이미지만 fetchPriority="high"를 부여합니다.
 */
function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false)

  const liveUrl = project.url?.trim() || ''
  const codeUrl = project.code?.trim() || ''
  const summaryText = project.summary?.trim() || ''
  const learnedText = project.learned?.trim() || ''
  const imageFile = project.image?.trim() || ''
  const isAboveFold = index < 3

  return (
    <article className="project-card">
      {imageFile && !imageFailed ? (
        <img
          className="card-screenshot"
          src={`./screenshots/${imageFile}`}
          alt={`${project.title} 배포 화면 스크린샷`}
          width="1280"
          height="800"
          decoding="async"
          loading={isAboveFold ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : undefined}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="card-media-fallback">
          <span>{project.title} 스크린샷 준비 중</span>
        </div>
      )}

      <header className="card-header">
        <div className="card-meta-row">
          <span className="week-badge">{project.week}주차</span>
          <span className="repo-name">{project.repo}</span>
        </div>
        <h3 className="card-title">{project.title}</h3>
        {project.tools?.length > 0 && (
          <ul className="tool-list" aria-label={`${project.title} 사용 도구`}>
            {project.tools.map((tool) => (
              <li key={tool} className="tool-tag">
                {tool}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="card-content">
        {summaryText ? (
          <p className="card-summary">{summaryText}</p>
        ) : (
          <p className="card-summary-empty">
            한 줄 설명을 준비 중입니다.
          </p>
        )}

        {learnedText && (
          <p className="card-learned">
            <span className="card-learned-label">배운 점</span>
            {learnedText}
          </p>
        )}
      </div>

      <footer className="card-footer">
        {liveUrl ? (
          <a
            className="card-action card-action-primary"
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            배포 사이트
            <span className="visually-hidden">
              {' '}
              — {project.title} (새 탭에서 열림)
            </span>
          </a>
        ) : (
          <span className="status-pending">배포 준비 중</span>
        )}

        {codeUrl && (
          <a
            className="card-action card-action-secondary"
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            저장소 코드
            <span className="visually-hidden">
              {' '}
              — {project.title} GitHub (새 탭에서 열림)
            </span>
          </a>
        )}
      </footer>
    </article>
  )
}

function App() {
  const displayName = profile.name?.trim() || '이름을 입력하세요'
  const introText =
    profile.intro?.trim() || 'src/data/projects.js에서 한 줄 소개를 입력하세요.'
  const githubUrl = profile.github?.trim() || ''
  const deployedCount = projects.filter((p) => Boolean(p.url?.trim())).length

  useEffect(() => {
    document.title = `${displayName} | 웹콘텐츠 포트폴리오`
  }, [displayName])

  return (
    <div className="page-shell">
      <a href="#projects-heading" className="skip-link visually-hidden">
        결과물 갤러리로 건너뛰기
      </a>

      <header className="site-header">
        <div className="container hero-inner">
          <span className="hero-eyebrow">웹콘텐츠 제작 · 한 학기 포트폴리오</span>
          <h1 className="hero-title">{displayName}</h1>
          <p className="hero-intro">{introText}</p>

          <div className="hero-actions">
            {githubUrl && (
              <a
                className="hero-github-link"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub 프로필
                <span className="visually-hidden"> (새 탭에서 열림)</span>
              </a>
            )}

            <div className="hero-stats" aria-label="포트폴리오 요약">
              <span className="hero-stat-item">
                전체 결과물 <strong className="hero-stat-value">{projects.length}개</strong>
              </span>
              <span className="hero-stat-item" aria-hidden="true">
                ·
              </span>
              <span className="hero-stat-item">
                배포 완료 <strong className="hero-stat-value">{deployedCount}개</strong>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="site-main">
        <div className="container">
          <div className="section-header">
            <h2 id="projects-heading" className="section-title" tabIndex={-1}>
              결과물 갤러리
            </h2>
            <p className="section-caption">
              4주차부터 12주차까지 제작한 웹 결과물 모음
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.repo} project={project} index={index} />
            ))}
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {displayName}. Web Contents Portfolio.</p>
          {githubUrl && (
            <a
              className="footer-link"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub 바로가기
              <span className="visually-hidden"> (새 탭에서 열림)</span>
            </a>
          )}
        </div>
      </footer>
    </div>
  )
}

export default App
