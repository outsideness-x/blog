import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/marks";
import { ScreenViewer } from "@/components/screen-viewer";
import { T } from "@/components/text";
import { SITE_URL } from "@/lib/site";
import styles from "./corium.module.css";

const path = "/projects/corium";
const title = "CORIUM — Soft Tissue";
const description =
  "The identity and editorial website of my independent design studio, from a kinetic masthead and magazine spreads to an interactive anatomy study.";
const images = [{ url: `${path}/cover.webp`, width: 1920, height: 1200, alt: title }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

const spreads = [
  {
    src: `${path}/studio.webp`,
    width: 1920,
    height: 1280,
    caption: {
      en: "02–03 / Studio. Unnatural Ascension, a figure draped in stone.",
      ru: "02–03 / Студия. Unnatural Ascension, фигура в каменной драпировке.",
    },
  },
  {
    src: `${path}/practice.webp`,
    width: 1536,
    height: 1024,
    caption: {
      en: "04–05 / Practice. Hostile and the portrait behind the poster.",
      ru: "04–05 / Практика. Hostile и портрет, из которого вырос плакат.",
    },
  },
  {
    src: `${path}/manifesto.webp`,
    width: 1536,
    height: 1024,
    caption: {
      en: "06–07 / Manifesto. A face cut into strips of newsprint in Soft Violence.",
      ru: "06–07 / Манифест. Soft Violence, лицо между полосками газетной бумаги.",
    },
  },
];

function Masthead() {
  return (
    <section className={styles.masthead}>
      <div className={styles.copy}>
        <p className="eyebrow">
          <T en="01 / THE MASTHEAD" ru="01 / ЛОГОТИП" />
        </p>
        <h2><T en="A second layer of ink." ru="Второй слой краски." /></h2>
        <p>
          <T
            en="On the studio site, moving the pointer across the lettering pulls thin strips of the original artwork out of register. A pink impression shows through the cuts. I kept the original mark intact underneath, so the fine strokes meet again as soon as the pointer stops."
            ru="На сайте студии курсор сдвигает тонкие полоски букв, как при несовмещении печатных форм. В прорезях проступает розовый оттиск. Под ним я оставил исходный рисунок целиком. Стоит остановить курсор, и тонкие штрихи снова сходятся."
          />
        </p>
      </div>
      <label className={styles.proof}>
        <span className={styles.mark} aria-hidden="true">
          <span /><span /><span /><span /><span />
        </span>
        <span className={styles.switch}>
          <input type="checkbox" />
          <T en="Separate the layers" ru="Сдвинуть слои" />
        </span>
      </label>
    </section>
  );
}

function Issue() {
  return (
    <section className={styles.issue}>
      <div className={styles.intro}>
        <div>
          <p className="eyebrow">
            <T en="02 / THE SPREADS" ru="02 / РАЗВОРОТЫ" />
          </p>
          <h2><T en="One print per spread." ru="Один постер на разворот." /></h2>
        </div>
        <p>
          <T
            en="I paired each chapter with a print and let the two trade places down the page. The stone figure faces the introduction. On the next spread, the mask in Hostile fills the left page. On a phone the two pages stack, with the caption still attached to its print."
            ru="К каждой главе я подобрал постер. На первом развороте справа от текста стоит каменная фигура. На следующем маска из Hostile занимает уже левую полосу. На телефоне страницы встают одна под другой, а подпись остаётся рядом с постером."
          />
        </p>
      </div>
      <div className={styles.desk}>
        {spreads.map((screen) => (
          <figure key={screen.src}>
            <ScreenViewer screen={screen} className={styles.sheet} />
            <figcaption><T {...screen.caption} /></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Aftermotion() {
  return (
    <section id="aftermotion" className={styles.atlas}>
      <div className={styles.copy}>
        <p className={styles.folio}>
          <T en="03 / SPECULATIVE ANATOMY" ru="03 / ВООБРАЖАЕМАЯ АНАТОМИЯ" />
        </p>
        <h2>After<em>motion</em></h2>
        <p>
          <T
            en="You’re home, but you can still feel the train taking a bend. For a study in the studio archive, I imagined an organ that stores those turns in three loops and sends them back through a bundle of red fibres."
            ru="Вы уже дома, а вас всё ещё покачивает, будто поезд входит в поворот. Для этюда из архива студии я придумал орган, который запоминает повороты в трёх петлях и передаёт их обратно по пучку красных волокон."
          />
        </p>
        <p>
          <T
            en="I aligned the engraving and the radiograph on the same spiral. Switch views to look through the shell."
            ru="Я совместил гравюру и рентгеновский снимок по центру спирали. Переключите вид, чтобы заглянуть под оболочку."
          />
        </p>
        <fieldset className={styles.views}>
          <legend><T en="Fig. 01 / Organum viatoris" ru="Рис. 01 / Organum viatoris" /></legend>
          <label>
            <input type="radio" name="projection" value="surface" defaultChecked />
            <T en="Surface" ru="Поверхность" />
          </label>
          <label>
            <input type="radio" name="projection" value="xray" />
            <T en="X-ray" ru="Рентген" />
          </label>
        </fieldset>
      </div>
      <div className={styles.organ} aria-hidden="true">
        <Image src={`${path}/etching.webp`} width={1360} height={1360} alt="" unoptimized />
        <Image src={`${path}/radiograph.webp`} width={1360} height={1360} alt="" unoptimized />
      </div>
    </section>
  );
}

export default function Corium() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${images[0].url}`,
    author: { "@type": "Person", name: "Alex", url: SITE_URL },
  };
  return (
    <article className={`case-page ${styles.case}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="case-cover" id="case-top">
        <div className="cover-topline">
          <Link href="/projects">← <T en="Selected work" ru="Все проекты" /></Link>
          <span><T en="DESIGN STUDIO" ru="ДИЗАЙН-СТУДИЯ" /> / 05</span>
          <a href="#aftermotion">Aftermotion ↓</a>
        </div>
        <h1 className={`cover-scene ${styles.cover}`}>
          <picture>
            <source media="(max-width: 600px)" srcSet={`${path}/mobile.webp`} width="960" height="1320" />
            <Image
              src={`${path}/cover.webp`}
              alt="CORIUM — Soft Tissue"
              width={1920}
              height={1200}
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </picture>
        </h1>
        <div className="cover-bottomline">
          <span><T en="Art direction, identity & web development" ru="Арт-дирекшн, айдентика и веб-разработка" /></span>
          <a href="#case-story"><T en="Explore the case" ru="Смотреть кейс" /><span>↓</span></a>
        </div>
      </header>
      <div className="page-width" id="case-story">
        <section className={styles.opening}>
          <p className="eyebrow">
            <T en="05 / MY DESIGN STUDIO" ru="05 / МОЯ ДИЗАЙН-СТУДИЯ" />
          </p>
          <h2>
            <T en="A studio site you can leaf through." ru="Сайт студии, который можно листать." />
          </h2>
          <p>
            <T
              en="I wanted a place where the apps I build could sit alongside my posters and experiments in motion. I made a magazine for the web. Its first issue takes its name from the studio: corium is the layer of soft tissue just beneath the surface of the skin."
              ru="Мне хотелось собрать в одном месте свои приложения, постеры и эксперименты с движением. Так появился сайт студии в форме журнала. Тему первого номера, Soft Tissue, подсказало само название студии: corium — это дерма, слой ткани под поверхностью кожи."
            />
          </p>
          <span className="hand">Soft Tissue &nbsp; / &nbsp; № 01, 2026</span>
        </section>
        <Masthead />
        <Issue />
        <Aftermotion />
        <section className="case-try">
          <div>
            <p className="eyebrow"><T en="IDENTITY & WEB DESIGN" ru="АЙДЕНТИКА И ВЕБ-ДИЗАЙН" /></p>
            <h2><T en="What should your site feel like?" ru="Каким вы видите свой сайт?" /></h2>
          </div>
          <div className="case-contact-actions">
            <Link className="button button-light" href="/contacts">
              <T en="Discuss a project" ru="Обсудить проект" /><Arrow diagonal />
            </Link>
          </div>
        </section>
        <Link href="/projects/orot" className="next-project next-orot">
          <div>
            <p className="eyebrow"><T en="NEXT PROJECT" ru="СЛЕДУЮЩИЙ ПРОЕКТ" /> / 01</p>
            <h2>OROT</h2>
            <p><T en="A language begins with a story." ru="Язык начинается с истории." /></p>
          </div>
          <span className="round-link glass"><Arrow diagonal /></span>
        </Link>
      </div>
    </article>
  );
}
