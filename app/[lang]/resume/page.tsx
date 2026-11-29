import type { Metadata } from "next";
import localFont from "next/font/local";
// Print fonts for the Chinese resume PDF. Chrome embeds variable and macOS system fonts as Type 3 glyphs (resume-zh.pdf
// was about 870 KB); static files embed as small subsets. `npm run resume:pdf` opens /zh/resume?pdf, which applies them
// on screen too so they finish loading before headless Chrome prints (globals.css, `html[data-pdf] .cv-zh`).
// Imported here, not in the layout, so other pages do not carry these @font-face rules.
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/600.css";
import "@fontsource/noto-sans-sc/700.css";
import { asLang, pageMeta } from "@/lib/meta";
import { Link } from "@/lib/ui/link";
import { activities, education, interest, name, projects, skills, type Row } from "@/lib/data/resume";
import { activitiesKo, educationKo, interestKo, licenseKo, nameKo, personalKo, projectsKo, skillsKo, summaryKo, trainingKo } from "@/lib/data/resume-ko";
import { awardsZh, campusZh, certZh, educationZh, intentZh, nameZh, personalZh, projectsZh, selfZh, skillsZh } from "@/lib/data/resume-zh";
import { site } from "@/lib/data/site";
import { T } from "@/lib/i18n/t";

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/resume", { title: { ko: "이력서", en: "Resume", zh: "简历" }, description: { ko: "학력, 프로젝트, 수상, 도구를 한 장으로 정리한 이력서.", en: "Education, projects, awards and tools on one page.", zh: "一页整理的学历、项目、获奖与工具。" } });
}

const printKr = localFont({
  src: [
    { path: "../../../node_modules/pretendard/dist/web/static/woff2/Pretendard-Regular.woff2", weight: "400" },
    { path: "../../../node_modules/pretendard/dist/web/static/woff2/Pretendard-SemiBold.woff2", weight: "600" },
    { path: "../../../node_modules/pretendard/dist/web/static/woff2/Pretendard-Bold.woff2", weight: "700" },
  ],
  preload: false,
  adjustFontFallback: false,
  variable: "--font-print",
});

// Contact line, printed only (the site header already has these). Links stay clickable in the PDF.
const bare = (u: string) => u.replace(/^https:\/\/(www\.)?/, "");
function Contact() {
  return (
    <p className="cv-print">
      <a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.github}>{bare(site.github)}</a>
      {site.linkedin && <> · <a href={site.linkedin}>{bare(site.linkedin)}</a></>}
    </p>
  );
}

const W = (w: Row["when"]) => (typeof w === "string" ? w : <T {...w} />);

function Body({ r }: { r: Row }) {
  return (
    <>
      {r.title && (
        <strong>
          <T {...r.title} />
          {r.href && <span className="cv-go" aria-hidden="true">→</span>}
        </strong>
      )}
      {r.sub && <small><T {...r.sub} /></small>}
      {r.points && (
        <ul className="cv-points">
          {r.points.map((p, i) => <li key={i}><T {...p} /></li>)}
        </ul>
      )}
    </>
  );
}

// Each row with an href opens the project (or post) that tells the whole story.
function Section({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="cv-sec">
      <h2>{title}</h2>
      <ul>
        {rows.map((r, i) => (
          <li key={i}>
            <span className="cv-when">{W(r.when)}</span>
            {r.href ? (
              <Link href={r.href} className="cv-what cv-link"><Body r={r} /></Link>
            ) : (
              <div className="cv-what"><Body r={r} /></div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Three different documents, one per site language, each written to that market's conventions and with its own PDF:
// Korean resume (lib/data/resume-ko.ts), Chinese 简历 (lib/data/resume-zh.ts), English CV (lib/data/resume.ts, below).
function ZhResume() {
  return (
    <div className={`cv cv-zh ${printKr.variable}`} lang="zh-CN">
      <header className="cv-head">
        <h1 className="page">个人简历</h1>
        <p className="cv-name">{nameZh}</p>
        <Contact />
        <p className="cv-personal">{personalZh}</p>
        <p className="cv-interest">{intentZh}</p>
        <a className="cv-pdf" href="/resume-zh.pdf" download>下载 PDF</a>
      </header>
      <Section title="教育背景" rows={educationZh} />
      <Section title="科研与项目经历" rows={projectsZh} />
      <Section title="专业技能" rows={skillsZh} />
      <Section title="证书与培训" rows={certZh} />
      <Section title="荣誉奖项" rows={awardsZh} />
      <Section title="校园经历" rows={campusZh} />
      <section className="cv-sec">
        <h2>自我评价</h2>
        <ul className="cv-points cv-summary">
          {selfZh.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>
    </div>
  );
}

// Korean order follows Korean semiconductor hiring guides: personal line (with military service) and target role,
// education with major courses, job training, projects, skills split by equipment / process / tools, then languages,
// licences, awards and activities.
function KoResume() {
  return (
    <div className="cv" lang="ko">
      <header className="cv-head">
        <h1 className="page">이력서</h1>
        <p className="cv-name">{nameKo}</p>
        <Contact />
        <p className="cv-personal">{personalKo}</p>
        <p className="cv-interest">{interestKo}</p>
        <a className="cv-pdf" href="/resume-ko.pdf" download>PDF 받기</a>
      </header>
      <section className="cv-sec">
        <h2>핵심 역량</h2>
        <ul className="cv-points cv-summary">
          {summaryKo.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>
      <Section title="학력" rows={educationKo} />
      <Section title="직무 교육 · 실습" rows={trainingKo} />
      <Section title="프로젝트 경험" rows={projectsKo} />
      <Section title="보유 기술" rows={skillsKo} />
      <Section title="어학 · 자격" rows={licenseKo} />
      <Section title="수상 · 대외활동" rows={activitiesKo} />
    </div>
  );
}

export default async function Resume({ params }: P) {
  const lang = asLang((await params).lang);
  if (lang === "ko") return <KoResume />;
  if (lang === "zh") return <ZhResume />;
  return <EnResume />;
}

// English CV in the one-page US/UK layout: name and contact centred, ruled section headings, and per entry the
// organisation and place on one line, the role and dates in italics under it. Same layout on screen and in the PDF.
function EnEntry({ r }: { r: Row }) {
  const title = r.title && <strong><T {...r.title} /></strong>;
  return (
    <li className="cve-entry">
      <div className="cve-row">
        {r.href ? <Link href={r.href} className="cve-link">{title}</Link> : title}
        <span>{r.where ?? W(r.when)}</span>
      </div>
      {r.sub && (
        <div className="cve-row cve-sub">
          <span><T {...r.sub} /></span>
          {r.where && <span>{W(r.when)}</span>}
        </div>
      )}
      {r.points && <ul className="cve-points">{r.points.map((p, i) => <li key={i}><T {...p} /></li>)}</ul>}
    </li>
  );
}

function EnSec({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="cve-sec">
      <h2>{title}</h2>
      <ul>{rows.map((r, i) => <EnEntry key={i} r={r} />)}</ul>
    </section>
  );
}

const bareUrl = (u: string) => u.replace(/^https:\/\/(www\.)?/, "");

function EnResume() {
  return (
    <div className="cve" lang="en">
      <header className="cve-head">
        {site.resume && <a className="cv-pdf" href={site.resume} download>Download PDF</a>}
        <h1 className="cve-name">{name}</h1>
        <p className="cve-contact">
          {site.linkedin && <><a href={site.linkedin}>LinkedIn</a> | </>}
          <a href={site.github}>{bareUrl(site.github)}</a> | <a href={`mailto:${site.email}`}>{site.email}</a> | <a href="https://cuzmayb.com">cuzmayb.com</a>
        </p>
        <p className="cve-target">{interest}</p>
      </header>
      <EnSec title="Education" rows={education} />
      <EnSec title="Research & Projects" rows={projects} />
      <EnSec title="Honors & Activities" rows={activities} />
      <section className="cve-sec">
        <h2>Skills & Additional Information</h2>
        <ul className="cve-skills">{skills.map((s) => <li key={s.label}><b>{s.label}:</b> {s.text}</li>)}</ul>
      </section>
    </div>
  );
}
