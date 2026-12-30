"use client";

import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { CategorySelector } from "@/components/product/category-selector";
import { ProductRow } from "@/components/product/product-row";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { textLinkClass } from "@/components/ui/text-link";
import accessories from "@/data/accessories.json";
import accessoryDetails from "@/data/accessory-details.json";
import brochures from "@/data/brochures.json";
import { workpieces } from "@/data/workpieces";
import { useCatalogue } from "@/hooks/use-catalogue";
import { useSpecs } from "@/hooks/use-specs";
import { answerQuestion, type AnswerResult, type ProductAnswer } from "@/lib/product-answer";
import { accessoryHref, routes } from "@/lib/routes";
import type { MachineModel } from "@/types/catalogue";

const details = accessoryDetails as Record<string, { description: string; photo?: string }>;
const brochureOf = brochures.models as Record<string, string>;
const paragraph = "text-pretty leading-[1.61] text-body md:text-[17px]";

/** First two values of a model and its catalogue. */
function ModelFacts({ model }: { model: MachineModel }) {
  const { ready, withSpecs } = useSpecs();
  const specs = ready ? withSpecs(model).specs.slice(0, 2) : [];

  return (
    <>
      <dl className="my-5 grid min-h-[62px] grid-cols-2 gap-x-6">
        {specs.map(({ label, value }) => (
          <div key={label} className="border-t border-line pt-3">
            <dt className="text-[0.82rem] leading-[1.55] text-body md:text-[0.9rem]">{label}</dt>
            <dd className="mt-1.5 text-[1.11rem] font-bold leading-[1.25] tracking-[-0.03em] md:text-[1.22rem]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <a
        href={`/brochures/${brochureOf[model.id]}.pdf`}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center gap-2.5 rounded-sm border border-ink px-4 text-[0.9rem] font-bold tracking-[-0.02em] transition hover:bg-ink hover:text-white md:min-h-12 md:px-[1.35rem] md:text-[0.96rem]"
      >
        <Icon name="download" className="size-[1.1rem]" />
        Download Catalogue
      </a>
      <p className="mt-3 text-sm leading-normal text-body">
        Preview values. Confirm the configuration with Engineering.
      </p>
    </>
  );
}

function ResultRow({ result, onClose }: { result: AnswerResult; onClose: () => void }) {
  const { title, text, model } = result;
  return (
    <ProductRow
      title={title}
      text={text}
      href={model?.href ?? accessoryHref(title)}
      image={model ? model.image : details[title].photo}
      onSelect={onClose}
    >
      <EnquiryButton
        kind="engineering"
        label="Enquire"
        ariaLabel={`Enquire about ${title}`}
        className={textLinkClass}
        context={model ? `${text.split(" · ")[0]} · ${title}` : title}
      />
    </ProductRow>
  );
}

function Answer({ answer, question, onClose }: { answer: ProductAnswer; question: string; onClose: () => void }) {
  if (answer.kind === "results") {
    const [first] = answer.results;
    const single = answer.results.length === 1;
    return (
      <>
        {!single && <p className={`${paragraph} mb-5 mt-4`}>Choose the exact family or model.</p>}
        <ul>
          {answer.results.map((result) => (
            <ResultRow key={result.model?.id ?? result.title} result={result} onClose={onClose} />
          ))}
        </ul>
        {single &&
          (first.model ? (
            <ModelFacts model={first.model} />
          ) : (
            <p className={`${paragraph} mt-4`}>{details[first.title].description}</p>
          ))}
      </>
    );
  }

  if (answer.kind === "workpiece") {
    const { name, advice } = workpieces[answer.workpiece];
    return (
      <>
        <p className={`${paragraph} mb-5 mt-4`}>
          Start with {name.toLowerCase()}. {advice}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button href={`${routes.findByWorkpiece}?part=${answer.workpiece}`} onClick={onClose}>
            Enter workpiece dimensions
          </Button>
          <EnquiryButton
            kind="engineering"
            label="Ask an engineer"
            context={name}
            message={question}
            className={textLinkClass}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <p className={`${paragraph} mb-5 mt-4`}>
        Engineering can confirm the configuration and commercial details. Include the model and operation.
      </p>
      <EnquiryButton
        kind="engineering"
        variant="primary"
        label="Ask a person"
        context="Product assistant"
        message={question}
      />
    </>
  );
}

/** Product assistant of the header: finds a machine or accessory, or the person to ask. */
export function AssistantDialog({ onClose }: { onClose: () => void }) {
  const catalogue = useCatalogue();
  const [choosing, setChoosing] = useState(false);
  const [question, setQuestion] = useState("");

  if (choosing) {
    return (
      <Dialog title="Machine selector" onClose={onClose}>
        <CategorySelector onSelect={onClose} />
      </Dialog>
    );
  }

  return (
    <Dialog title="Product assistant" onClose={onClose}>
      <div className="px-5 py-4 md:px-7 md:pb-8 md:pt-6">
        <p className="text-sm leading-normal text-body">
          Guided preview · Live AI is off. Search public product names only. Please leave out confidential details.
        </p>
        <div className="my-[18px] flex flex-wrap items-center gap-2.5 md:mt-6 md:gap-3">
          <Button variant="outline" className="border-ink!" onClick={() => setChoosing(true)}>
            Choose a machine
          </Button>
          <Button variant="outline" className="border-ink!" href={routes.catalogues} onClick={onClose}>
            Find a catalogue
          </Button>
          <EnquiryButton
            kind="engineering"
            label="Talk to Engineering"
            context="Product assistant"
            className={textLinkClass}
          />
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setQuestion(String(new FormData(event.currentTarget).get("question")).trim());
          }}
        >
          <label className="block text-[0.93rem] font-bold leading-[1.55]">
            What do you need?
            <input
              data-autofocus
              name="question"
              type="search"
              maxLength={100}
              required
              autoComplete="off"
              placeholder="CNC FL 3000 or ATC"
              className="mt-1.5 block min-h-[49px] w-full rounded-[3px] border border-[#b7c4ce] bg-white px-3 text-base font-normal placeholder:text-body"
            />
          </label>
          <Button type="submit" className="mt-3.5">
            Find an answer
          </Button>
        </form>
        <div aria-live="polite">
          {question && catalogue && (
            <Answer
              key={question}
              question={question}
              onClose={onClose}
              answer={answerQuestion(question, catalogue, accessories)}
            />
          )}
        </div>
      </div>
    </Dialog>
  );
}
