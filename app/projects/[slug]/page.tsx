import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, works } from "@/lib/projects";
import { T, type Bilingual } from "@/components/text";
import { CaseCover } from "@/components/case-cover";
import { Arrow } from "@/components/marks";
import { OrotStudy, DipleStudy, InkeptStudy } from "@/components/case-studies";
import { SITE_URL } from "@/lib/site";
import "./plates.css";

const chapters: Record<string, (Bilingual & { id: string })[]> = {
  orot: [
    { id: "hangul", en: "Hangul", ru: "Хангыль" },
    { id: "reading", en: "Reading", ru: "Чтение" },
    { id: "lightstick", en: "Lightstick", ru: "Лайтстик" },
    { id: "motion", en: "Motion", ru: "Движение" },
    { id: "beyond", en: "Brand", ru: "Бренд" },
  ],
  diple: [
    { id: "page", en: "The page", ru: "Страница" },
    { id: "margin", en: "The margin", ru: "Поля" },
    { id: "desk", en: "Writing on Mac", ru: "Текст на Mac" },
    { id: "motion", en: "Motion", ru: "Движение" },
  ],
  inkept: [
    { id: "ink", en: "The icon", ru: "Иконка" },
    { id: "workspace", en: "Workspace", ru: "Заметки" },
    { id: "typst", en: "Typst", ru: "Typst" },
    { id: "recall", en: "Recall", ru: "Карточки" },
    { id: "night", en: "Night", ru: "Тёмная тема" },
  ],
};

const categories: Record<string, string> = {
  orot: "EducationalApplication",
  diple: "ReferenceApplication",
  inkept: "EducationalApplication",
};
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  return {
    title: project ? `${project.name} — case study` : "Project",
    description: project
      ? `${project.description.en} Designed and built by Alex for ${project.platform}.`
      : undefined,
    alternates: { canonical: `/projects/${params.slug}` },
  };
}
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  const next = works[(works.indexOf(project) + 1) % works.length];
  const contents = chapters[project.slug];
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description.en,
    operatingSystem: project.platform.includes("macOS") ? "iOS, macOS" : "iOS",
    applicationCategory: categories[project.slug],
    url: project.store,
    author: { "@type": "Person", name: "Alex", url: SITE_URL },
  };
  return (
    <article className={`case-page folio case-${project.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CaseCover project={project} />
      <div className="page-width" id="case-story">
        <dl className="case-facts">
          <div>
            <dt>
              <T en="MY PART" ru="МОЯ РОЛЬ" />
            </dt>
            <dd>
              <T
                en="UI/UX design & development"
                ru="UI/UX-дизайн и разработка"
              />
            </dd>
          </div>
          <div>
            <dt>
              <T en="PLATFORMS" ru="ПЛАТФОРМЫ" />
            </dt>
            <dd>{project.platform}</dd>
          </div>
          <div>
            <dt>
              <T en="FOCUS" ru="НАПРАВЛЕНИЕ" />
            </dt>
            <dd>
              <T {...project.category} />
            </dd>
          </div>
          <div>
            <dt>
              <T en="STATUS" ru="СТАТУС" />
            </dt>
            <dd>
              <span className="status-dot" />{" "}
              <T en="Live on the App Store" ru="Доступно в App Store" />
            </dd>
          </div>
        </dl>
        <section className="case-overview">
          <div>
            <p className="eyebrow">
              <T en="THE BRIEF" ru="ЗАДАЧА" />
            </p>
            <h2>
              <T {...project.thesis} />
            </h2>
          </div>
          <p>
            <T {...project.overview} />
          </p>
        </section>
        <nav className="folio-index" aria-label="Chapters / Главы">
          {contents.map(({ id, en, ru }, index) => (
            <a key={id} href={`#${id}`}>
              <span>0{index + 1}</span> <T en={en} ru={ru} />
            </a>
          ))}
        </nav>
        {project.slug === "orot" ? (
          <OrotStudy />
        ) : project.slug === "diple" ? (
          <DipleStudy />
        ) : (
          <InkeptStudy />
        )}
        <section className="folio-notes">
          <div>
            <p className="eyebrow">{project.name} / {project.platform}</p>
            <h2><T en="Product notes" ru="О приложении" /></h2>
          </div>
          <div>
            {project.features.map((feature) => (
              <details key={feature.title.en}>
                <summary><T {...feature.title} /></summary>
                <p><T {...feature.text} /></p>
              </details>
            ))}
          </div>
        </section>
        <section className="case-try">
          <div>
            <p className="eyebrow">
              <T en="HAVE SOMETHING IN MIND?" ru="ЕСТЬ ИДЕЯ ПРОДУКТА?" />
            </p>
            <h2>
              <T en="Let’s talk it through." ru="Давайте обсудим." />
            </h2>
          </div>
          <div className="case-contact-actions">
            <Link className="button button-light" href="/contacts">
              <T en="Discuss a project" ru="Обсудить проект" />
              <Arrow diagonal />
            </Link>
            <a
              className="text-link"
              href={project.store}
              target="_blank"
              rel="noreferrer"
            >
              <T en="Try the app" ru="Попробовать приложение" />
              <Arrow diagonal />
            </a>
            {project.source && (
              <a
                className="text-link"
                href={project.source}
                target="_blank"
                rel="noreferrer"
              >
                <T en="Read the code" ru="Посмотреть код" />
                <Arrow diagonal />
              </a>
            )}
          </div>
        </section>
        <div className="folio-end">
          {project.slug === "orot" && (
            <a href="https://www.pexels.com/video/nighttime-urban-train-crossing-surveillance-40718715/">
              <T en="Night footage" ru="Ночные съёмки" /> · 정규송 Nui MALAMA
            </a>
          )}
          <a href="#case-top"><T en="Back to top" ru="К началу" /> ↑</a>
        </div>
        <Link
          href={`/projects/${next.slug}`}
          className={`next-project next-${next.slug}`}
        >
          <div>
            <p className="eyebrow">
              <T en="NEXT PROJECT" ru="СЛЕДУЮЩИЙ ПРОЕКТ" /> / {next.number}
            </p>
            <h2>{next.name}</h2>
            <p>
              <T {...next.line} />
            </p>
          </div>
          <span className="round-link glass">
            <Arrow diagonal />
          </span>
        </Link>
      </div>
    </article>
  );
}
