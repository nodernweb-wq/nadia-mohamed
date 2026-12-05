"use client";
import { useState, useMemo } from "react";
import SecHead from "./ui/SecHead";
import Icon from "./ui/Icon";
import Img from "./ui/Img";
import Modal from "./ui/Modal";
import { ordCats } from "@/lib/categories";
import { safeRatio } from "@/lib/ratio";
export default function Designs({ c }) {
  const d = c.designs,
    ui = c.ui,
    brands = useMemo(() => ["", ...ordCats(d.categories, d.items.map((i) => i.brand))], [d]);
  const [f, setF] = useState(""),
    [n, setN] = useState(d.pageSize),
    [o, setO] = useState(null),
    list = f ? d.items.filter((i) => i.brand === f) : d.items,
    shown = list.slice(0, n),
    left = list.length - shown.length;
  return (
    <section
      id="designs"
      aria-labelledby="designs-h"
      className="mx-auto max-w-6xl px-5 py-14 md:py-20"
    >
      <SecHead id="designs-h" label={d.label} title={d.title} sub={d.sub} />
      <div
        role="group"
        aria-label={d.label}
        className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0"
      >
        {brands.map((x) => (
          <button
            key={x || "all"}
            type="button"
            aria-pressed={x === f}
            onClick={() => {
              setF(x);
              setN(d.pageSize);
            }}
            className={`chip shrink-0 !text-[11px] tracking-wider ${x === f ? "!border-navy bg-navy text-white" : "hover:border-sun hover:bg-sunsoft"}`}
          >
            {(x || ui.all).toUpperCase()}
          </button>
        ))}
      </div>
      <ul
        key={f}
        className="tab-in columns-2 gap-3 md:columns-4 md:gap-5 lg:columns-5"
      >
        {shown.map((i) => (
          <li key={i.img} className="reveal mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => setO(i)}
              aria-haspopup="dialog"
              className="group block w-full text-start"
            >
              <span
                className="relative block overflow-hidden rounded-2xl border border-line bg-white"
                style={{ aspectRatio: safeRatio(i.ratio) }}
              >
                <Img
                  src={i.img}
                  alt={i.title}
                  fill
                  loading="lazy"
                  sizes="(min-width:1024px) 25vw,(min-width:768px) 33vw,50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 flex">
                <span className="rounded-full bg-sun px-2 py-0.5 text-[9px] font-extrabold tracking-wider">
                  {(i.brand || "").toUpperCase()}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {list.length > d.pageSize && (
        <button
          type="button"
          aria-expanded={left === 0}
          onClick={() => (left > 0 ? setN(n + d.pageSize) : setN(d.pageSize))}
          className="btn btn-line mt-6 w-full !rounded-full md:mx-auto md:flex md:w-72"
        >
          {left > 0 ? ui.showMore : ui.showLess}
          <Icon
            n="down"
            className={`h-4 w-4 transition ${left > 0 ? "" : "rotate-180"}`}
          />
        </button>
      )}
      <Modal
        open={!!o}
        onClose={() => setO(null)}
        title={o ? o.brand : ""}
        closeLabel={ui.close}
      >
        {o && (
          <div
            className="relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white"
            style={{ aspectRatio: safeRatio(o.ratio, 0.3, 3) }}
          >
            <Img
              src={o.img}
              alt={o.title}
              fill
              sizes="(min-width:768px) 600px,94vw"
              className="object-contain"
            />
          </div>
        )}
      </Modal>
    </section>
  );
}
