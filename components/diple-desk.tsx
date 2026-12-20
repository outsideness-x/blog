"use client";

import { useState } from "react";
import { ScreenViewer } from "./screen-viewer";
import { T } from "./text";

const views = [
  {
    label: { en: "Library", ru: "Библиотека" },
    src: "/projects/diple/mac-library.webp",
    caption: {
      en: "The selected book keeps its place on the shelf. Its progress and reading controls open alongside it.",
      ru: "Выбранная книга остаётся на полке. Рядом видно, сколько уже прочитано и откуда продолжить.",
    },
  },
  {
    label: { en: "Notes", ru: "Заметки" },
    src: "/projects/diple/mac-notes.webp",
    caption: {
      en: "The list narrows to make room for a draft. The quote from chapter X now sits inside an essay on the sublime.",
      ru: "Список становится уже, уступая место черновику. Цитата из главы X теперь в тексте эссе о возвышенном.",
    },
  },
];

export function DipleDesk() {
  const [view, setView] = useState(views[0]);
  return (
    <figure className="folio-desk">
      <div className="view-selector" role="group" aria-label="diple / macOS">
        {views.map((option) => (
          <button
            type="button"
            key={option.src}
            aria-pressed={option === view}
            onClick={() => setView(option)}
          >
            <T {...option.label} />
          </button>
        ))}
      </div>
      <div className="mac-showcase">
        <ScreenViewer screen={{ ...view, width: 2400, height: 1500 }} />
      </div>
      <figcaption aria-live="polite">
        <T {...view.caption} />
      </figcaption>
    </figure>
  );
}
