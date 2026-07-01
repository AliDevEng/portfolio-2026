"use client";

import { Github, FolderOpen, Lock, Sparkles, Check, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Section from "@/components/Section";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <Section id="projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium uppercase tracking-wider text-red-400 mb-2">
            Showcase
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Projects <span className="text-red-400">Showcase</span>
          </h2>
          <p className="mt-3 text-gray-400">
            Full-stack applications, backend APIs, and production work
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={project.featured ? "md:col-span-2 lg:col-span-3" : ""}
            >
              <Card
                className={`group relative overflow-hidden h-full flex flex-col transition-all hover:shadow-lg hover:shadow-red-500/5 ${
                  project.featured
                    ? "border-red-500/25 hover:border-red-500/50 bg-gradient-to-br from-gray-950/80 to-red-950/10"
                    : "hover:border-red-500/30"
                }`}
              >
                {/* Accent bar */}
                <div className="h-1 w-full bg-gradient-to-r from-red-500 to-rose-500" />

                {/* Featured ribbon */}
                {project.featured && (
                  <div className="absolute right-4 top-4">
                    <Badge className="gap-1 border-red-500/40 bg-red-500/15 text-red-300">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </Badge>
                  </div>
                )}

                <CardContent
                  className={`flex-1 p-6 ${
                    project.featured
                      ? "lg:grid lg:grid-cols-2 lg:gap-8"
                      : ""
                  }`}
                >
                  {/* Left / primary column */}
                  <div>
                    <div className="flex items-start gap-3 mb-4 pr-24">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                        <FolderOpen className="h-5 w-5" />
                      </div>
                      <div>
                        {project.category && (
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-red-400/80">
                            {project.category}
                          </p>
                        )}
                        <h3 className="text-lg font-semibold text-white leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Right / secondary column (highlights) */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-5 lg:mt-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-3">
                        Key Highlights
                      </p>
                      <ul className="space-y-2.5">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm text-gray-300">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                            <span className="leading-snug">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>

                <div className="px-6 pb-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>

                <CardFooter className="gap-3 p-6 pt-4">
                  {project.confidential ? (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled
                      className="opacity-60 cursor-not-allowed"
                    >
                      <Lock className="mr-1.5 h-3.5 w-3.5" />
                      Confidential
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-1.5 h-3.5 w-3.5" />
                        Source
                      </a>
                    </Button>
                  )}
                  {project.demo && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ArrowUpRight className="mr-1.5 h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
