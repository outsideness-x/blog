import Image from "next/image";
import { InkMark } from "./marks";
import { Device } from "./reel";
export function Flower({
  className = "",
  size = 160,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      className={`flower ${className}`}
      src="/projects/inkept/flower.webp"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
    />
  );
}
export function ProjectArt({ slug }: { slug: string }) {
  return (
    <div className={`project-art art-${slug}`} aria-hidden="true">
      {slug === "orot" && (
        <>
          <Image
            src="/projects/orot/street.webp"
            alt=""
            fill
            sizes="(max-width: 1440px) 94vw, 1300px"
            className="print-street"
          />
          <div className="print-title">
            <span lang="ko" className="hand">오롯</span>
            OROT
          </div>
          <Device className="print-reader" island>
            <Image src="/projects/orot/reading-hd.webp" alt="" fill sizes="(max-width: 760px) 30vw, 320px" />
          </Device>
          <Device className="print-welcome" island>
            <Image src="/projects/orot/welcome.webp" alt="" fill sizes="(max-width: 760px) 30vw, 320px" />
          </Device>
        </>
      )}
      {slug === "diple" && (
        <>
          <div className="print-imprint">
            <InkMark symbol="✳" />
            <span>diple.</span>
            <i>Read &amp; reflect</i>
          </div>
          <Device className="print-margin">
            <Image src="/projects/diple/margin.webp" alt="" fill sizes="(max-width: 760px) 45vw, 340px" />
          </Device>
        </>
      )}
      {slug === "chemical" && (
        <div className="print-proof hand">
          <span>chemical</span>
          <span>Aa</span><span lang="ru">Яя</span><span lang="ko">한</span>
          <span>love notes</span>
        </div>
      )}
      {(slug === "inkept" || slug === "corium") && (
        <Image
          src={slug === "inkept" ? "/projects/inkept/studio.webp" : "/projects/corium/cover.webp"}
          className="print-photo"
          alt=""
          fill
          sizes="(max-width: 760px) 92vw, (max-width: 1320px) 60vw, 850px"
        />
      )}
    </div>
  );
}
