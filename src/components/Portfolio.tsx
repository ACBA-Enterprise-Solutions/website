import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectSample,
} from "@/data/siteData";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type FilterValue = "All" | ProjectCategory;

const CATEGORIES: FilterValue[] = [
  "All",
  "Business Systems",
  "Web Apps",
  "Automation",
];

interface PortfolioProps {
  onSelectProject: (project: ProjectSample) => void;
}

export function Portfolio({ onSelectProject }: PortfolioProps) {
  const [filter, setFilter] = useState<FilterValue>("All");

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Selected Portfolio
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Examples of Systems We Build
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Representative sample builds showing the structure, clarity, and
              interfaces behind our business software solutions.
            </p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as FilterValue)}
            className="w-full lg:w-auto"
          >
            <TabsList className="w-full justify-start sm:w-auto">
              {CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <TabsTrigger key={category} value={category} className="gap-1.5">
                    <span>{category}</span>
                    <span className="text-[11px] text-slate-400">{count}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-xs transition-all duration-200 hover:border-blue-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
                      {project.category}
                    </span>
                    <Badge variant="outline">{project.badge}</Badge>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    <span>View details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
