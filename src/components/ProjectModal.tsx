import { ArrowRight, Check } from "lucide-react";
import type { InquiryType, ProjectSample } from "@/data/siteData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface ProjectModalProps {
  project: ProjectSample | null;
  onClose: () => void;
  onAskSimilar: (projectTitle: string, inquiryType: InquiryType) => void;
}

export function ProjectModal({
  project,
  onClose,
  onAskSimilar,
}: ProjectModalProps) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl">
        {project && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
                  {project.category}
                </span>
                <Badge variant="outline">{project.badge}</Badge>
              </div>
              <DialogTitle className="pt-1 font-display text-2xl font-bold text-slate-900">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-slate-600">
                {project.summary}
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Ideal for
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {project.idealFor}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Problem it solves
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {project.problemSolved}
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                      strokeWidth={2}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="button" variant="ghost" onClick={onClose}>
                Close
              </Button>
              <Button
                type="button"
                onClick={() => onAskSimilar(project.title, project.inquiryType)}
              >
                Request Something Similar
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
