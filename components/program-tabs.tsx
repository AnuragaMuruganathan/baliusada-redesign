"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { programs, whatsapp } from "@/lib/content";
import { ResponsiveImage } from "./responsive-image";

export function ProgramTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const program = programs[active];

  const selectTab = (index: number) => {
    const next = (index + programs.length) % programs.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (["ArrowRight", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      selectTab(index + 1);
    } else if (["ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      selectTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(programs.length - 1);
    }
  };

  return (
    <div className="program-explorer">
      <div className="program-tabs" role="tablist" aria-label="Pilih program meditasi">
        {programs.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            id={`tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`panel-${item.id}`}
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "is-active" : undefined}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div
        key={program.id}
        id={`panel-${program.id}`}
        className="program-panel"
        role="tabpanel"
        aria-labelledby={`tab-${program.id}`}
      >
        <div className="program-copy">
          <h3>{program.title}</h3>
          <p>{program.description}</p>
          <ul>
            {program.points.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" size={18} strokeWidth={1.8} />
                {point}
              </li>
            ))}
          </ul>
          <a
            className="text-link"
            href={whatsapp(`Halo Bali Usada, saya ingin bertanya tentang ${program.name}.`)}
            target="_blank"
            rel="noreferrer"
          >
            Tanya program ini
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="program-image">
          <ResponsiveImage
            name={program.image}
            alt={program.imageAlt}
            sizes="(max-width: 1023px) 100vw, 58vw"
          />
        </div>
      </div>
      <div className="program-levels" aria-label={`Tahapan ${program.name}`}>
        {program.levels.map((level) => (
          <div key={level.name} className="program-level">
            <h4>{level.name}</h4>
            <p>{level.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
