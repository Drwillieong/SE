"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { ArrowUpRight, Droplets, Plus, Shirt, Sparkles, WashingMachine } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { Money } from "@/components/shared/money";

const tabs = [
  ["laundry", "Wash, Dry & Fold", WashingMachine],
  ["dryCleaning", "Dry Cleaning", Shirt],
  ["selfService", "Self Service", Droplets],
  ["addon", "Add-ons", Sparkles],
] as const;

export function ServiceCatalog() {
  const [category, setCategory] = useState<string>("laundry");
  const services = useQuery(api.catalog.listServices, {});
  const selected = services?.filter((service) => service.category === category) ?? [];
  const activeTab = tabs.find(([key]) => key === category);
  const CategoryIcon = activeTab?.[2] ?? WashingMachine;

  return (
    <div className="mt-8">
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Service categories">
        {tabs.map(([key, label, Icon]) => {
          const active = category === key;
          return (
            <button
              key={key}
              id={`service-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="service-list"
              tabIndex={active ? 0 : -1}
              onClick={() => setCategory(key)}
              onKeyDown={(event) => {
                const current = tabs.findIndex(([tabKey]) => tabKey === category);
                let next = current;
                if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
                else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = tabs.length - 1;
                else return;
                event.preventDefault();
                setCategory(tabs[next][0]);
                event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']")[next]?.focus();
              }}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-bold transition ${
                active
                  ? "bg-[#D9829A] text-[#303039] shadow-sm"
                  : "border border-[#E2DCD8] bg-white/75 text-[#68636B] hover:border-[#D9829A] hover:bg-white"
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      {services === undefined ? (
        <div className="mt-5 flex min-h-40 items-center justify-center rounded-3xl border border-dashed border-[#D8D0CC] bg-white/55 p-6 text-sm text-[#77727A]" role="status">
          <span className="mr-2 size-2 animate-pulse rounded-full bg-[#D9829A]" />
          Loading services…
        </div>
      ) : (
        <div
          id="service-list"
          role="tabpanel"
          aria-labelledby={`service-tab-${category}`}
          className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {selected.map((service, index) => (
            <article
              key={service._id}
              className="group flex min-h-56 flex-col rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-[0_8px_24px_-20px_rgba(48,48,57,.3)] transition duration-200 hover:-translate-y-1 hover:border-[#DDB7C1] hover:shadow-[0_20px_38px_-24px_rgba(48,48,57,.25)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`grid size-11 place-items-center rounded-2xl ${index % 2 === 0 ? "bg-[#F7ECEF] text-[#A94F69]" : "bg-[#EEF1EB] text-[#5C6B55]"}`}>
                  <CategoryIcon size={20} aria-hidden="true" />
                </span>
                <ArrowUpRight size={17} className="text-[#B5ADB0] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A94F69]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-extrabold tracking-tight text-[#303039]">{service.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#68636B]">{service.description}</p>
              <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EEEAE7] pt-4">
                <span className="text-xs font-medium text-[#77727A]">
                  {service.pricingType === "quote" ? "Starting at" : "Price"}
                </span>
                <span className="font-heading text-base font-extrabold text-[#303039]">
                  <Money cents={service.startingPrice ?? service.price} />
                  {service.pricingType === "per_load" && <span className="ml-1 text-xs font-semibold text-[#77727A]">/ load</span>}
                </span>
              </div>
            </article>
          ))}
          {selected.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-[#D8D0CC] bg-white/55 p-8 text-center">
              <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-[#F1DEE3] text-[#A94F69]"><Plus size={20}/></span>
              <p className="mt-3 font-bold text-[#303039]">No services in this category yet</p>
              <p className="mt-1 text-sm text-[#77727A]">Try another category to see what’s available.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
