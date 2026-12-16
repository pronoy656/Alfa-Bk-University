import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TitleSubtitle } from "@/components/shared";

export default function FacultiesSection() {
  // The six faculties in src/data/faculties.json, with matching names,
  // routes, and colors.
  const faculties = [
    {
      name: "Finance, Trade and\nAccounting",
      href: "/faculties/finance-trade-accounting",
      bg: "bg-[#998472]",
      hoverBg: "hover:bg-[#8d7967]",
    },
    {
      name: "Foreign Languages",
      href: "/faculties/foreign-languages",
      bg: "bg-[#DF5C55]",
      hoverBg: "hover:bg-[#cb4f48]",
    },
    {
      name: "Management in Sports",
      href: "/faculties/management-sports",
      bg: "bg-[#708090]",
      hoverBg: "hover:bg-[#627180]",
    },
    {
      name: "Information\nTechnologies",
      href: "/faculties/information-technologies",
      bg: "bg-[#257DD4]",
      hoverBg: "hover:bg-[#1f6ebc]",
    },
    {
      name: "Mathematics and\nComputer Science",
      href: "/faculties/mathematics-computer-science",
      bg: "bg-[#6F52B2]",
      hoverBg: "hover:bg-[#60449e]",
    },
    {
      name: "Psychology",
      href: "/faculties/psychology",
      bg: "bg-[#E11D48]",
      hoverBg: "hover:bg-[#be123c]",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <TitleSubtitle
          tag="02 · ACADEMIC COMMUNITY"
          kickerClassName="!text-[#DF5C55]"
          title="OUR FACULTIES"
          size="xl"
          uppercase
          className="mb-10 fade-up-scroll"
        />

        {/* 6 Colorful Faculty Cards Grid (3 columns x 2 rows) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {faculties.map((fac, idx) => (
            <Link
              key={idx}
              href={fac.href}
              className={`group ${fac.bg} ${fac.hoverBg} text-white rounded-xl p-5 h-36 sm:h-40 flex flex-col justify-between transition-colors duration-200 fade-up-scroll`}
            >
              <h3 className="font-bold text-base sm:text-lg leading-snug whitespace-pre-line text-white">
                {fac.name}
              </h3>

              <div className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-white/85 group-hover:text-white transition-colors">
                <span className="group-hover:underline underline-offset-2">VIEW FACULTY</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>

        {/* Small sample disclaimer */}
        <p className="mt-6 text-[11px] text-slate-400 tracking-wide fade-up-scroll">
          Faculty names and academic details shown as sample / unverified content.
        </p>
      </div>
    </section>
  );
}
