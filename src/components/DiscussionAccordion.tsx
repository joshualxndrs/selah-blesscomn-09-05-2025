import { ChevronDown, MessagesSquare } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function DiscussionAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const { discussion } = devotionalContent;

  return (
    <section id="discussion" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader
            eyebrow={discussion.eyebrow}
            title={discussion.title}
            intro={discussion.intro}
            align="center"
          />
        </Reveal>

        <div className="mt-10 space-y-4">
          {discussion.questions.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `discussion-panel-${index}`;
            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div className="rounded-3xl border border-white/10 bg-white/[0.04]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-start justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="flex gap-4">
                      <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-2xl bg-signal/12 text-signal">
                        <MessagesSquare size={18} />
                      </span>
                      <span className="text-base font-black leading-7 text-white sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-2 shrink-0 text-white/50 transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      size={20}
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={panelId}
                      className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6"
                    >
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-ember/85">
                        Leader prompt
                      </p>
                      <p className="mt-2 text-sm leading-7 text-white/64">
                        {item.leaderPrompt}
                      </p>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
