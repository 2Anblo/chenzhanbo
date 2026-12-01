'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Github,
  Linkedin,
  Mail,
  FileText,
  GraduationCap,
  Briefcase,
  Wrench,
  Send,
  Compass,
  FolderGit2,
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { AboutDocument } from '@/lib/about-content';

const categoryOrder = ['ai', 'backend', 'tools'] as const;

/** Renders a description; several lines become a bullet list, with a short "Label：" prefix emphasised. */
function Description({ text }: { text: string }) {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  if (lines.length < 2) {
    return <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>;
  }
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line, index) => {
        const match = line.match(/^([^：:]{1,24})(：|:\s+)(.+)$/);
        return (
          <li key={index} className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed">
            <span className="mt-[0.6rem] h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>
              {match ? <><span className="font-medium text-foreground">{match[1]}</span>{match[2]}{match[3]}</> : line}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
export default function AboutPage({ content }: { content: AboutDocument }) {
  const { locale } = useTranslation();
  const resume = content[locale];
  const groupedSkills = categoryOrder.map(category => ({ category, skills: resume.skills.filter(skill => skill.category === category) })).filter(group => group.skills.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          {resume.labels.backToHome}
        </Link>

        {/* Header */}
        <header className="mt-8 mb-16 flex flex-col md:flex-row gap-8 items-start border-y border-border py-8">
          <div className="w-24 h-24 rounded-full bg-muted border border-border overflow-hidden relative flex-shrink-0">
            <Image
              src={resume.avatar}
              alt={resume.name}
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight font-display">
              {resume.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{resume.title}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {resume.contact.github && <a
                href={resume.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-foreground/20 pb-0.5 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-150"
              >
                <Github size={12} />
                {resume.labels.github}
              </a>}
              {resume.contact.linkedin && (
                <a
                  href={resume.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-foreground/20 pb-0.5 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-150"
                >
                  <Linkedin size={12} />
                  {resume.labels.linkedin}
                </a>
              )}
              <a
                href={`mailto:${resume.contact.email}`}
                className="inline-flex items-center gap-1.5 border-b border-foreground/20 pb-0.5 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-150"
              >
                <Mail size={12} />
                {resume.contact.email}
              </a>
            </div>
          </div>
        </header>

        {/* Bio */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
            {resume.labels.fullBioTitle}
          </h2>
          <div className="grid gap-6 border-y border-border py-6 md:grid-cols-[1fr_220px]">
            <p className="text-muted-foreground text-sm leading-[1.8] whitespace-pre-line">{resume.summary}</p>
            <div className="flex flex-wrap items-start gap-4 md:flex-col md:border-l md:border-border md:pl-5">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <FileText size={14} />
                {resume.labels.viewResume}
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors duration-150"
              >
                {resume.labels.projectsTitle}
              </Link>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <GraduationCap size={18} className="text-primary" />
            {resume.labels.educationTitle}
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {resume.education.map((edu) => (
              <div
                key={edu.school}
                className="py-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-base font-medium text-foreground">{edu.school}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {edu.major} · {edu.degree}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                {edu.description && (
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        {resume.projects.length > 0 && (
          <section className="mb-16">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <FolderGit2 size={18} className="text-primary" />
              {resume.labels.projectsTitle}
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {resume.projects.map((project) => (
                <article
                  key={`${project.name}-${project.period}`}
                  className="grid gap-3 py-5 md:grid-cols-[190px_1fr]"
                >
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">{project.period}</p>
                    {project.context && <p className="mt-2 text-sm font-medium text-foreground">{project.context}</p>}
                  </div>
                  <div className="md:border-l md:border-border md:pl-5">
                    <h3 className="text-base font-medium text-foreground">{project.name}</h3>
                    {project.tech && <p className="mt-1 font-mono text-xs text-muted-foreground">{project.tech}</p>}
                    <Description text={project.description} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {resume.experience && resume.experience.length > 0 && (
          <section className="mb-16">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Briefcase size={18} className="text-primary" />
              {resume.labels.experienceTitle}
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {resume.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="grid gap-3 py-5 md:grid-cols-[190px_1fr]"
                >
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">{exp.period}</p>
                    <p className="mt-2 text-sm font-medium text-foreground">{exp.role}</p>
                  </div>
                  <div className="md:border-l md:border-border md:pl-5">
                    <h3 className="text-base font-medium text-foreground">{exp.company}</h3>
                    <Description text={exp.description} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Wrench size={18} className="text-primary" />
            {resume.labels.techStackTitle}
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {groupedSkills.map(({ category, skills }, index) => {
              const label = resume.categories[category];

              return (
                <div
                  key={category}
                  className="grid gap-5 py-6 md:grid-cols-[150px_1fr]"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                  </div>
                  <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {skills.map((skill) => (
                      <article key={skill.name} className="border-l border-border pl-4">
                        <h3 className="text-base font-medium text-foreground">{skill.name}</h3>
                        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                          {skill.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-16" aria-labelledby="learning-radar-title">
          <h2 id="learning-radar-title" className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Compass size={18} className="text-primary" />{resume.labels.learningTitle}
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">{resume.labels.learningDescription}</p>
          <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-2">
            {resume.learning.length ? resume.learning.map((item, index) => (
              <article key={index} className="border-l border-border pl-4">
                <h3 className="text-base font-medium text-foreground">{item.name}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed whitespace-pre-line">{item.description}</p>
              </article>
            )) : <p className="text-sm text-muted-foreground">{resume.labels.learningEmpty}</p>}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="border-y border-border py-8 text-center md:py-10">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground font-display">
            {resume.labels.contactTitle}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {resume.contact.email}
          </p>
          <a
            href={`mailto:${resume.contact.email}`}
            className="inline-flex items-center gap-2 mt-6 border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Send size={14} />
            {resume.labels.contactCta}
          </a>
        </section>
      </div>
    </div>
  );
}
