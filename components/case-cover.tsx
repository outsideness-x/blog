import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { T } from "./text";
import { Arrow, Scribble } from "./marks";
import { LoopVideo } from "./media";
import { Device } from "./reel";

function CoverArt({ slug }: { slug: string }) {
  if (slug === "orot") {
    return (
      <>
        <LoopVideo
          className="folio-crossing"
          src="/projects/plates/crossing.mp4"
          poster="/projects/plates/crossing.webp"
          width={1680}
          height={796}
          label="Night crossing / Ночной переезд"
        />
        <Device className="folio-phone" island>
          <Image
            className="device-shot"
            src="/projects/plates/love.webp"
            fill
            sizes="(max-width: 700px) 42vw, 310px"
            alt="OROT — reading 사랑 in the third Hangul lesson"
            priority
          />
        </Device>
      </>
    );
  }
  if (slug === "diple") {
    return (
      <>
        <Image
          className="folio-engraving"
          src="/projects/plates/montanvert.webp"
          width={2400}
          height={820}
          sizes="(max-width: 700px) 180vw, 100vw"
          alt="A solitary figure above the glacier in chapter X of Frankenstein"
          priority
        />
        <span className="folio-ribbon" aria-hidden="true" />
        <Device className="folio-phone">
          <Image
            className="device-shot"
            src="/projects/diple/reader.webp"
            fill
            sizes="(max-width: 700px) 42vw, 310px"
            alt="A passage highlighted in Mary Shelley’s Frankenstein in diple"
            priority
          />
        </Device>
      </>
    );
  }
  return (
    <>
      <Image
        src="/projects/plates/bloom.webp"
        className="folio-petal"
        width={2400}
        height={1200}
        sizes="(max-width: 700px) 160vw, 100vw"
        alt="Pencil hatching on the petals of inkept’s forget-me-not"
        priority
      />
      <div className="folio-leaf" aria-hidden="true" />
      <Image
        className="folio-botanical"
        src="/projects/plates/pen.webp"
        width={800}
        height={800}
        alt=""
        sizes="(max-width: 700px) 21vw, 160px"
      />
      <Image
        className="folio-phone"
        src="/projects/inkept/iphone-4-board-detail.webp"
        width={745}
        height={1600}
        sizes="(max-width: 700px) 42vw, 310px"
        alt="Biology cards on the inkept board"
        priority
      />
    </>
  );
}

export function CaseCover({ project }: { project: Project }) {
  return (
    <header className="case-cover folio-cover" id="case-top">
      <div className="cover-topline">
        <Link href="/projects">
          ← <T en="Selected work" ru="Все проекты" />
        </Link>
        <span>
          <T en="INDEPENDENT PROJECT" ru="СВОЙ ПРОЕКТ" /> / {project.number}
        </span>
        <span className="cover-links">
          {project.source && (
            <a href={project.source} target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
          )}
          <a href={project.store} target="_blank" rel="noreferrer">
            App Store <Arrow diagonal />
          </a>
        </span>
      </div>
      <div className="cover-scene">
        <CoverArt slug={project.slug} />
        <div className="folio-title">
          <p className="folio-rubric">
            <T {...project.category} />
          </p>
          <h1>
            {project.name}
            {project.slug === "orot" && <span lang="ko" aria-hidden="true">오롯</span>}
            {project.slug === "inkept" && <Scribble />}
          </h1>
          <p className="folio-line">
            <T {...project.line} />
          </p>
        </div>
      </div>
      <div className="cover-bottomline">
        <span>
          {project.platform} <span className="cover-divider">/</span>{" "}
          <T en="Design & development" ru="Дизайн и разработка" />
        </span>
        <a href="#case-story">
          <T en="Explore the case" ru="Смотреть кейс" />
          <span>↓</span>
        </a>
      </div>
    </header>
  );
}
