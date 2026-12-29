import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HiArrowLeft, HiChevronRight, HiX } from 'react-icons/hi';

import Button from '../common/Button';
import GuideAnswer from './GuideAnswer';
import { NEXT_TOPICS, START_TOPICS } from '../../data/guideTopics';
import { useTranslation } from '../../i18n';
import { findAnswer } from '../../lib/ai/guideAnswer';

const MAX_CHARS = 300;

function QuestionList({ topics, onPick }) {
  const { t } = useTranslation();

  return (
    <ul className="border-b border-line">
      {topics.map((topic) => (
        <li key={topic} className="border-t border-line">
          <button
            type="button"
            onClick={() => onPick(topic)}
            className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-3 text-start text-row leading-snug font-bold text-primary underline-offset-4 hover:underline"
          >
            {t(`askGuide.topics.${topic}.q`)}
            <HiChevronRight aria-hidden="true" className="h-6 w-6 shrink-0 rtl:rotate-180" />
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Side panel that shows one short, prepared answer at a time. */
export default function GuidePanel({ onClose }) {
  const { t } = useTranslation();
  const [answer, setAnswer] = useState(null);
  const [seen, setSeen] = useState([]);
  const [input, setInput] = useState('');
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const headingRef = useRef(null);

  // showModal traps focus and closes on Escape. Closing in a layout effect, while
  // the dialog is still in the page, returns focus to the opener.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  const show = (next) => {
    setAnswer(next);
    if (next) setSeen((topics) => [...topics, next.topic]);
  };

  useEffect(() => {
    if (!answer) return;
    bodyRef.current.scrollTop = 0;
    headingRef.current.focus({ preventScroll: true });
  }, [answer]);

  const ask = (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    show({ ...findAnswer(question), question });
    setInput('');
  };

  const pickTopic = (topic) => show({ topic });

  const backToStart = () => {
    setAnswer(null);
    bodyRef.current.scrollTop = 0;
    bodyRef.current.focus({ preventScroll: true });
  };

  const nextTopics = NEXT_TOPICS.filter((topic) => !seen.includes(topic)).slice(0, 3);

  return (
    <dialog
      ref={dialogRef}
      onClose={(event) => {
        // Strict mode closes and reopens the dialog on mount; ignore that close.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="guide-panel-title"
      className="site-menu guide-panel bg-background text-primary"
    >
      <div className="flex h-full flex-col">
        <div className="on-navy shrink-0 px-5 pb-6 pt-3 sm:px-8">
          <div className="flex items-center justify-between">
            <h2 id="guide-panel-title" className="text-xl font-bold">
              {t('ai.guideTitle')}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="-me-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-xs"
            >
              <HiX className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={ask} className="mt-3 flex gap-2">
            <label htmlFor="guide-question" className="sr-only">
              {t('askGuide.inputLabel')}
            </label>
            <input
              id="guide-question"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={MAX_CHARS}
              autoComplete="off"
              enterKeyHint="search"
              dir="auto"
              placeholder={t('askGuide.inputLabel')}
              className="min-h-14 min-w-0 flex-1 rounded-xs bg-white px-4 text-xl text-cta-ink placeholder:text-[#50536b]"
            />
            <Button type="submit" variant="light" className="min-h-14 px-5 text-xl!">
              {t('askGuide.ask')}
            </Button>
          </form>
        </div>

        <div
          ref={bodyRef}
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 outline-none sm:px-8"
        >
          {answer ? (
            <>
              <button
                type="button"
                onClick={backToStart}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-lg text-muted hover:underline"
              >
                <HiArrowLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                {t('askGuide.allQuestions')}
              </button>
              <div className="mt-3 flex flex-col gap-6 text-[1.375rem] leading-relaxed">
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  dir="auto"
                  className="text-item leading-tight font-bold wrap-anywhere outline-none"
                >
                  {answer.question ?? t(`askGuide.topics.${answer.topic}.q`)}
                </h3>
                <GuideAnswer
                  answer={answer}
                  onClose={onClose}
                  onPickProject={(projectId, question) =>
                    show({ topic: 'project', projectId, question })
                  }
                />
              </div>
              {nextTopics.length > 0 && (
                <section className="mt-12">
                  <h3 className="mb-3 text-lg text-muted">{t('askGuide.more')}</h3>
                  <QuestionList topics={nextTopics} onPick={pickTopic} />
                </section>
              )}
            </>
          ) : (
            <>
              <h3 className="mb-3 text-lg text-muted">{t('askGuide.start')}</h3>
              <QuestionList topics={START_TOPICS} onPick={pickTopic} />
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
