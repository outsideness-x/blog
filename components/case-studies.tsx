import Image from "next/image";
import type { ReactNode } from "react";
import { T, type Bilingual } from "./text";
import { ScreenViewer } from "./screen-viewer";
import { InkMark } from "./marks";
import { KoreanStudy, MemoryStudy, InkeptViews } from "./interaction-study";
import { CaseReel, Device, type ReelItem } from "./reel";
import { LoopVideo } from "./media";
import { dipleMotion, orotMotion } from "@/lib/motion";
import { BrandWorld } from "./brand-world";
import { DipleDesk } from "./diple-desk";

function Chapter({
  number,
  en,
  ru,
  children,
}: Bilingual & { number: string; children: ReactNode }) {
  return (
    <div className="chapter-heading">
      <p className="eyebrow">
        <span>{number}</span> / <T en={en} ru={ru} />
      </p>
      <h2>{children}</h2>
    </div>
  );
}

function MotionSection({
  items,
  heading,
  intro,
  label,
}: {
  items: ReelItem[];
  heading: { en: ReactNode; ru: ReactNode };
  intro: Bilingual;
  label: Bilingual;
}) {
  return (
    <section className="motion-section" id="motion">
      <div className="motion-intro">
        <Chapter number="04" en="IN MOTION" ru="В ДВИЖЕНИИ">
          <T {...heading} />
        </Chapter>
        <p><T {...intro} /></p>
      </div>
      <CaseReel items={items} label={label} />
    </section>
  );
}

function StudyLabel() {
  return (
    <p className="study-label">
      <span className="status-dot" />
      <T en="TRY IT HERE" ru="ПОПРОБУЙТЕ САМИ" />
      <span><InkMark symbol="↘" /></span>
    </p>
  );
}

function HangulLesson() {
  return (
    <section id="hangul">
      <div className="motion-intro">
        <Chapter number="01" en="THE FIRST LESSON" ru="ПЕРВЫЙ УРОК">
          <T
            en={<>A person.<br /><em>Then the sun.</em></>}
            ru={<>Человек.<br /><em>А потом солнце.</em></>}
          />
        </Chapter>
        <p>
          <T
            en="How do you teach stroke order without a paragraph of instructions? The little guide draws a person standing upright and a sun to their right. Trace those two marks and you’ve written ㅏ, the vowel ‘a’."
            ru="Как объяснить порядок штрихов без длинной инструкции? Маленький проводник рисует человека, а справа от него — солнце. Обведите две черты, и получится ㅏ, корейская гласная «а»."
          />
        </p>
      </div>
      <div className="primer-plate folio-print">
        <div className="primer-detail">
          <Image
            src="/projects/plates/lesson-paper.webp"
            width={2400}
            height={1200}
            sizes="(max-width: 760px) 140vw, 100vw"
            alt="Two strokes on a ruled notebook page, with a sun marking the starting point"
          />
          <Image className="primer-down" src="/projects/plates/down.webp" width={260} height={780} alt="" />
          <Image className="primer-across" src="/projects/plates/across.webp" width={360} height={200} alt="" />
        </div>
        <div className="primer-proof">
          <ScreenViewer screen={{
            src: "/projects/plates/trace.webp", width: 1206, height: 2622,
            caption: { en: "Lesson 1 — the next pencil stroke", ru: "Урок 1 — следующий штрих" },
          }} />
          <ScreenViewer screen={{
            src: "/projects/plates/lesson.webp", width: 1206, height: 2622,
            caption: { en: "Lesson 7 — a summary to keep", ru: "Урок 7 — конспект на память" },
          }} />
          <p className="hand"><T en="from a stroke to a page" ru="от штриха до страницы" /></p>
        </div>
      </div>
    </section>
  );
}

function StoryScreens() {
  return (
    <figure className="story-night folio-print">
      <figcaption className="story-library">
        <div className="story-prints">
          <Image
            src="/projects/orot/cover-1.webp" width={900} height={1592}
            sizes="(max-width: 760px) 22vw, 190px"
            alt="종착역 — Terminal Station"
          />
          <Image
            src="/projects/orot/cover-2.webp" width={900} height={1592}
            sizes="(max-width: 760px) 22vw, 190px"
            alt="창문 — The Window"
          />
        </div>
        <div>
          <p className="hand"><T en="after dark in Seoul" ru="ночью в Сеуле" /></p>
          <p>
            <T
              en="The light in a window, a sign on an empty platform. The covers set the time of day. I kept the page dark so the night wouldn’t end when the book opened."
              ru="Свет в окне, вывеска на пустой платформе. Обложки задают время суток. Я оставил страницу тёмной, чтобы с первой строчкой в городе не наступало утро."
            />
          </p>
        </div>
      </figcaption>
      <Device island>
        <ScreenViewer screen={{
          src: "/projects/orot/reading-hd.webp", width: 900, height: 1955,
          caption: { en: "Reading a story in OROT", ru: "Чтение истории в OROT" },
        }} />
      </Device>
      <Device island>
        <ScreenViewer screen={{
          src: "/projects/orot/grammar-hd.webp", width: 900, height: 1955,
          caption: { en: "A sentence broken down by colour", ru: "Цветовой разбор предложения" },
        }} />
      </Device>
    </figure>
  );
}

export function OrotStudy() {
  return (
    <>
      <HangulLesson />
      <section className="decision-section" id="reading">
        <div className="decision-copy">
          <Chapter number="02" en="READING IN KOREAN" ru="ЧТЕНИЕ НА КОРЕЙСКОМ">
            <T
              en={<>How much help<br /><em>does a line need?</em></>}
              ru={<>Сколько подсказок<br /><em>нужно строке?</em></>}
            />
          </Chapter>
          <p>
            <T
              en="A translation under every sentence gives away the answer. A separate dictionary makes you lose your place. In OROT the reader chooses how much to uncover: tap a word for its meaning or open the whole line to see how the endings fit."
              ru="Если под каждой строкой сразу показать перевод, взгляд уйдёт к нему. А пока ищешь слово в словаре, теряешь место в книге. В OROT можно коснуться одного слова или открыть всю фразу и посмотреть, как работают окончания."
            />
          </p>
          <div className="decision-callout">
            <span>↳</span>
            <p>
              <T
                en="Try tapping each of the three words. The explanation changes, but the line stays exactly where you left it."
                ru="Нажмите по очереди на три слова. Пояснение меняется, а строка остаётся на месте."
              />
            </p>
          </div>
        </div>
        <div><StudyLabel /><KoreanStudy /></div>
      </section>
      <StoryScreens />
      <section className="reward-story" id="lightstick">
        <div className="reward-copy">
          <Chapter number="03" en="THE LAST PAGE" ru="ПОСЛЕДНЯЯ СТРАНИЦА">
            <T
              en={<>A light to<br /><em>take home.</em></>}
              ru={<>Взять с собой<br /><em>немного света.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="Finish your first story and a lightstick appears. It arrives unlit. Press the switch on the handle and a crescent rises inside the glass. That last gesture belongs to the reader."
              ru="За первую прочитанную историю вы получаете лайтстик. Сначала он не горит. Нажмите кнопку на ручке, и под стеклом поднимется месяц. Последний жест в этой истории остаётся за читателем."
            />
          </p>
          <a className="hand" href="#motion"><T en="watch it light up ↘" ru="как загорается месяц ↘" /></a>
        </div>
        <div className="reward-object">
          <span className="reward-ring ring-a" />
          <span className="reward-ring ring-b" />
          <Image src="/projects/orot/lightstick.webp" width={700} height={1052} sizes="320px" alt="OROT collectible crescent lightstick" />
          <span className="reward-label">01 / <T en="FIRST LIGHT" ru="ПЕРВЫЙ СВЕТ" /></span>
        </div>
      </section>
      <MotionSection
        items={orotMotion}
        heading={{
          en: <>Six moments<br /><em>in the reader.</em></>,
          ru: <>Шесть моментов<br /><em>за чтением.</em></>,
        }}
        intro={{
          en: "Choose a recording from the app. Follow the voice as it picks out words, turn a sheet in the notebook or switch on the lightstick in the last clip.",
          ru: "Выберите запись из приложения. Проследите за подсветкой слов в такт голосу, перелистните тетрадь или включите лайтстик в последнем ролике.",
        }}
        label={{ en: "OROT / IN THE APP", ru: "OROT / В ПРИЛОЖЕНИИ" }}
      />
      <BrandWorld />
    </>
  );
}

function ReadingProof() {
  return (
    <div className="reading-proof">
      <blockquote>
        <T
          en={<>“These sublime and magnificent scenes afforded me the greatest <mark>consolation</mark> that I was capable of receiving.”</>}
          ru={<>«Эти величественные, прекрасные картины давали мне самое большое <mark>утешение</mark>, какое я мог тогда получить».</>}
        />
      </blockquote>
      <cite><T en="Mary Shelley · Frankenstein, X" ru="Мэри Шелли · «Франкенштейн», X" /></cite>
      <fieldset>
        <legend><T en="Try a paper tone" ru="Выберите оттенок бумаги" /></legend>
        {[
          { tone: "ivory", en: "Ivory", ru: "Слоновая кость" },
          { tone: "sand", en: "Sand", ru: "Песок" },
          { tone: "sage", en: "Sage", ru: "Шалфей" },
          { tone: "night", en: "Night", ru: "Ночь" },
        ].map(({ tone, en, ru }) => (
          <label key={tone}>
            <input type="radio" name="paper-tone" value={tone} defaultChecked={tone === "ivory"} />
            <T en={en} ru={ru} />
          </label>
        ))}
      </fieldset>
    </div>
  );
}

export function DipleStudy() {
  return (
    <>
      <section id="page">
        <div className="motion-intro">
          <Chapter number="01" en="THE READER" ru="ЧТЕНИЕ">
            <T
              en={<>A line from<br /><em>Frankenstein.</em></>}
              ru={<>Строка из<br /><em>«Франкенштейна».</em></>}
            />
          </Chapter>
          <p>
            <T
              en="Follow one line from the moment you mark it to the essay it becomes. First, the page itself. Readers can set type, spacing, margins and paper tone. The highlight has to stay legible in daylight and in bed."
              ru="Проследим путь одной строки от выделения в книге до черновика эссе. Начнём со страницы. Читатель выбирает шрифт, интервал, поля и оттенок бумаги. Выделение должно хорошо читаться и на солнце, и перед сном."
            />
          </p>
        </div>
        <div className="reader-spread folio-print">
          <ReadingProof />
          <div className="reader-proof-screen">
            <Device>
              <ScreenViewer screen={{
                src: "/projects/diple/reader.webp", width: 880, height: 1912,
                caption: { en: "Chapter X, with a passage marked", ru: "Глава X с выделенной цитатой" },
              }} />
            </Device>
          </div>
        </div>
      </section>
      <section className="decision-section" id="margin">
        <div className="decision-copy">
          <Chapter number="02" en="THE MARGIN" ru="НА ПОЛЯХ">
            <T
              en={<>Consolation,<br /><em>not terror.</em></>}
              ru={<>Утешение,<br /><em>а не ужас.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="The mountains console Victor. Would Edmund Burke, who linked the sublime to terror, have expected that? A reader needs somewhere to put this question before the next sentence pushes it out of mind."
              ru="Горы утешают Виктора. Ожидал бы этого Эдмунд Бёрк, который связывал возвышенное с ужасом? Хочется записать вопрос, пока следующая фраза не вытеснила его из головы."
            />
          </p>
          <div className="decision-callout">
            <span>↳</span>
            <p>
              <T
                en="A small mark opens the margin. The book stays in view, and handwriting sets the reader’s voice apart from the author’s."
                ru="Маленький знак открывает поле. Текст книги остаётся на виду, а рукописный шрифт отличает голос читателя от голоса автора."
              />
            </p>
          </div>
        </div>
        <figure className="margin-diptych">
          <Device>
            <LoopVideo
              src="/projects/diple/motion/living-margin.mp4"
              poster="/projects/diple/motion/living-margin.webp"
              width={600}
              height={1304}
              label="Opening the margin / Заметка на полях"
            />
          </Device>
          <Device>
            <ScreenViewer screen={{
              src: "/projects/diple/margin.webp", width: 880, height: 1912,
              caption: { en: "A thought beside chapter X", ru: "Пометка к главе X" },
            }} />
          </Device>
        </figure>
      </section>
      <section id="desk" className="writing-desk folio-print">
        <div className="motion-intro">
          <Chapter number="03" en="WRITING ON MAC" ru="РАБОТА НА MAC">
            <T
              en={<>A note becomes<br /><em>an essay.</em></>}
              ru={<>Из пометки<br /><em>в эссе.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="A longer argument needs a desk. On Mac the same three columns hold the library and the notebook. Switch to Notes to see the beginning of a draft, with Shelley’s passage close at hand."
              ru="Для развёрнутого ответа нужен письменный стол. На Mac библиотека и блокнот делят одну сетку из трёх колонок. Откройте «Заметки»: там уже складывается план эссе, а под ним — та самая цитата Шелли."
            />
          </p>
        </div>
        <DipleDesk />
      </section>
      <MotionSection
        items={dipleMotion}
        heading={{
          en: <>The pace<br /><em>of a page.</em></>,
          ru: <>В ритме<br /><em>страницы.</em></>,
        }}
        intro={{
          en: "The ink spreads slowly enough to follow the selection. The tab bar folds away as soon as the text starts moving. Compare the timing in these six recordings from the app.",
          ru: "Чернила растекаются вслед за выделением. Панель вкладок сворачивается, едва текст приходит в движение. Сравните темп в шести записях из приложения.",
        }}
        label={{ en: "DIPLE. / IN THE APP", ru: "DIPLE. / В ПРИЛОЖЕНИИ" }}
      />
    </>
  );
}

function FlowerProofs() {
  return (
    <section id="ink" className="flower-proofs folio-print">
      <div className="motion-intro">
        <Chapter number="01" en="THE APP ICON" ru="ИКОНКА ПРИЛОЖЕНИЯ">
          <T
            en={<>A little<br /><em>forget-me-not.</em></>}
            ru={<>Почему<br /><em>незабудка?</em></>}
          />
        </Chapter>
        <p>
          <T
            en="I wanted a reminder you could draw in the corner of a notebook. The icon uses the same drawing engine as the marks inside inkept. Here it is, one pass at a time."
            ru="Хотелось напоминание, которое можно нарисовать в уголке тетради. Иконку рисует тот же движок, что и пометки внутри inkept. Вот как она собирается слой за слоем."
          />
        </p>
      </div>
      <div className="flower-passes">
        {[
          { file: "pen", en: "Ink outline", ru: "Контур тушью", size: 800 },
          { file: "wash", en: "Colour wash", ru: "Заливка", size: 800 },
          { file: "flower", en: "Pencil hatching", ru: "Штриховка", size: 1024 },
        ].map(({ file, en, ru, size }, index) => (
          <figure key={file}>
            <Image
              src={`/projects/plates/${file}.webp`}
              width={size} height={size} alt="" sizes="(max-width: 760px) 26vw, 260px"
            />
            <figcaption><span>0{index + 1}</span> <T en={en} ru={ru} /></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function InkeptStudy() {
  return (
    <>
      <FlowerProofs />
      <section className="workspace-editorial" id="workspace">
        <div className="motion-intro">
          <Chapter number="02" en="THE WORKSPACE" ru="РАБОЧЕЕ ПРОСТРАНСТВО">
            <T
              en={<>One folder.<br /><em>Three ways in.</em></>}
              ru={<>Одна папка.<br /><em>Три ракурса.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="The board puts a biology sketch beside the definitions it belongs with. The graph follows links between subjects. Open a note to work through one equation. The files stay in the folder you chose."
              ru="На доске рисунок клетки соседствует с определениями из биологии. На графе видны связи между предметами. В отдельной заметке можно сосредоточиться на уравнении. Файлы остаются в выбранной папке."
            />
          </p>
        </div>
        <InkeptViews />
      </section>
      <section className="wave-plate folio-print" id="typst">
        <div>
          <Chapter number="03" en="TYPST FIGURES" ru="ИЛЛЮСТРАЦИИ В TYPST">
            <T
              en={<>In the same<br /><em>hand.</em></>}
              ru={<>Одним<br /><em>почерком.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="How do you fit precise diagrams into a handwritten notebook? Keep the geometry exact and borrow the ink and colours of the page. A Typst template draws the wave right inside the note, on the device."
              ru="Как вписать точный чертёж в рукописный конспект? Сохранить геометрию, а цвета и толщину линий взять со страницы. Шаблон Typst строит волну прямо в заметке, на устройстве."
            />
          </p>
          <figure>
            <LoopVideo
              src="/projects/plates/field.mp4" poster="/projects/plates/field.webp"
              width={1480} height={720} label="Wave study / Движение волны"
            />
            <figcaption>
              <T en="Template 08 · animated for this study" ru="Шаблон 08 · анимация для кейса" />
            </figcaption>
          </figure>
        </div>
        <ScreenViewer screen={{
          src: "/projects/inkept/iphone-5-typst-detail.webp", width: 745, height: 1600,
          caption: { en: "Two figures in a physics note", ru: "Два графика в конспекте по физике" },
        }} />
      </section>
      <section className="decision-section" id="recall">
        <div className="decision-copy">
          <Chapter number="04" en="SPACED REPETITION" ru="ИНТЕРВАЛЬНЫЕ ПОВТОРЕНИЯ">
            <T
              en={<>When should<br /><em>a note return?</em></>}
              ru={<>Когда вернуться<br /><em>к записи?</em></>}
            />
          </Chapter>
          <p>
            <T
              en="A definition in your notes can become a flashcard. Try to recall the answer before you turn it over. In the app, you then rate how hard it was to remember. FSRS uses that rating to schedule the next review."
              ru="Определение из конспекта можно превратить в карточку. Вспомните ответ и только потом переверните её. В приложении вы оцениваете, легко ли дался ответ. По этой оценке алгоритм FSRS выбирает дату следующего повторения."
            />
          </p>
        </div>
        <div><StudyLabel /><MemoryStudy /></div>
      </section>
      <section id="night" className="ink-night folio-print">
        <div>
          <Chapter number="05" en="DARK APPEARANCE" ru="ТЁМНАЯ ТЕМА">
            <T
              en={<>The same map<br /><em>after dark.</em></>}
              ru={<>Знакомая карта<br /><em>после заката.</em></>}
            />
          </Chapter>
          <p>
            <T
              en="Blue for physics, red for algebra. Subjects keep their colours as you move from a note to the graph, even when the paper goes dark. Follow the links as the dots settle into place."
              ru="Синий для физики, красный для алгебры. Цвета предметов сохраняются и при переходе из заметки на граф, и в тёмной теме. Проследите, как точки собираются в группы."
            />
          </p>
        </div>
        <Device>
          <LoopVideo
            src="/projects/plates/graph.mp4" poster="/projects/plates/graph.webp"
            width={720} height={1564} label="Linked notes / Связи заметок"
          />
        </Device>
        <ScreenViewer screen={{
          src: "/projects/inkept/iphone-6-dark-detail.webp", width: 745, height: 1600,
          caption: { en: "A note in dark appearance", ru: "Заметка в тёмной теме" },
        }} />
      </section>
    </>
  );
}
