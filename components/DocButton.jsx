"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Modal from "./ui/Modal";
import Img from "./ui/Img";

const PlanView = dynamic(() => import("./PlanView"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-mute">…</p>,
});
const AdsView = dynamic(() => import("./AdsView"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-mute">…</p>,
});
const StrategyView = dynamic(() => import("./StrategyView"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-mute">…</p>,
});

export default function DocButton({ label, className, modal, link, ui, children }) {
  const [o, setO] = useState(false);

  if (link?.href) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {link.label || label}
        {children}
      </a>
    );
  }

  if (!modal) return null;

  const plan = modal.kind === "plan",
    ads = modal.kind === "ads",
    strat = modal.kind === "strategy";

  return (
    <>
      <button
        type="button"
        onClick={() => setO(true)}
        aria-haspopup="dialog"
        className={className}
      >
        {label}
        {children}
      </button>
      <Modal
        open={o}
        onClose={() => setO(false)}
        title={modal.title}
        closeLabel={ui.close}
        wide={plan || ads || strat}
      >
        {plan ? (
          <PlanView plan={modal.plan} ui={ui} />
        ) : ads ? (
          <AdsView ads={modal.ads} ui={ui} />
        ) : strat ? (
          <StrategyView strategy={modal.strategy} ui={ui} />
        ) : (
          <>
            {modal.text && (
              <p className="mb-4 text-sm leading-7 text-mute">{modal.text}</p>
            )}
            <div className="grid gap-4">
              {modal.images?.length ? (
                modal.images.map((i) => (
                  <a
                    key={i.img}
                    href={i.img}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${ui.openImage}: ${i.title}`}
                    className="relative block overflow-hidden rounded-2xl border border-line bg-white"
                    style={{ aspectRatio: i.ratio || modal.ratio }}
                  >
                    <Img
                      src={i.img}
                      alt={i.title}
                      fill
                      loading="lazy"
                      sizes="(min-width:768px) 820px,94vw"
                      className="object-contain"
                    />
                  </a>
                ))
              ) : (
                <p className="py-8 text-center text-mute">{ui.empty}</p>
              )}
            </div>
          </>
        )}
      </Modal>
    </>
  );
}