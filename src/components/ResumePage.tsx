'use client';

import Link from 'next/link';
import { ArrowLeft, Github, Linkedin, Mail, Download } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { getResumeData } from '@/lib/i18n/resume-data';
import DescriptionList from '@/components/DescriptionList';

const categoryLabels: Record<string, { label: string; color: string }> = {
  backend: { label: '#3B82F6', color: '#3B82F6' },
  ai: { label: '#8B5CF6', color: '#8B5CF6' },
  tools: { label: '#10B981', color: '#10B981' },
};

export default function ResumePage() {
  const { t, locale } = useTranslation();
  const resumeData = getResumeData(locale);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          {t('common.backToHome')}
        </Link>

        {/* Resume Header */}
        <header className="mb-12">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground tracking-tight font-display">
                {resumeData.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{resumeData.title}</p>
            </div>
            <a
              href={locale === 'en' ? '/resume/zhanbo-chen-resume-en.pdf' : '/resume/zhanbo-chen-resume-zh.pdf'}
              download={locale === 'en' ? 'Zhanbo_Chen_Resume.pdf' : '陈展博_简历.pdf'}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors duration-150"
            >
              <Download size={12} />
              {t('common.printPdf')}
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <a href="mailto:zhanboc2@illinois.edu" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Mail size={12} />
              zhanboc2@illinois.edu
            </a>
            <a href="https://github.com/2Anblo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Github size={12} />
              github.com/2Anblo
            </a>
            <a href="https://www.linkedin.com/in/zhanbo-chen-884913296/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Linkedin size={12} />
              linkedin.com/in/zhanbo-chen-884913296
            </a>
          </div>
        </header>

        {/* 个人简介 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-3 font-display">
            {t('resume.summaryTitle')}
          </h2>
          <p className="text-sm text-muted-foreground leading-[1.8] whitespace-pre-line">{resumeData.summary}</p>
        </section>

        {/* 教育经历 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
            {t('resume.educationTitle')}
          </h2>
          {resumeData.education.map((edu) => (
            <div key={edu.school} className="mb-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-medium text-foreground">{edu.school}</h3>
                  <p className="text-sm text-muted-foreground">{edu.major} · {edu.degree}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
              {edu.description && (
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{edu.description}</p>
              )}
            </div>
          ))}
        </section>

        {/* 项目经历 */}
        {resumeData.projectExperience && resumeData.projectExperience.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
              {t('resume.projectsTitle')}
            </h2>
            <div className="space-y-6">
              {resumeData.projectExperience.map((project) => (
                <div key={`${project.name}-${project.period}`} className="break-inside-avoid-page">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-base font-medium text-foreground">{project.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {[project.context, project.tech].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <span className="flex-shrink-0 text-xs text-muted-foreground">{project.period}</span>
                  </div>
                  <DescriptionList text={project.description} className="text-xs" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 实习经历 */}
        {resumeData.experience && resumeData.experience.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
              {t('resume.experienceTitle')}
            </h2>
            <div className="space-y-6">
              {resumeData.experience.map((exp) => (
                <div key={`${exp.company}-${exp.period}`}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-base font-medium text-foreground">{exp.company}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{exp.role}</p>
                    </div>
                    <span className="flex-shrink-0 text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  <DescriptionList text={exp.description} className="text-xs" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 技能 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
            {t('resume.skillsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {resumeData.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border"
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: categoryLabels[skill.category]?.color || '#3B82F6' }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    {skill.proficiency && (
                      <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 联系方式 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4 font-display">
            {t('resume.contactTitle')}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href="mailto:zhanboc2@illinois.edu" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail size={14} />
              zhanboc2@illinois.edu
            </a>
            <a href="https://github.com/2Anblo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Github size={14} />
              github.com/2Anblo
            </a>
            <a href="https://www.linkedin.com/in/zhanbo-chen-884913296/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Linkedin size={14} />
              linkedin.com/in/zhanbo-chen-884913296
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} {resumeData.name}. {t('resume.rights')}
          </p>
        </footer>
      </div>
    </div>
  );
}
