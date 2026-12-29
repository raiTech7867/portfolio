import React, { useState, useId } from 'react'
import { education } from '../../constant.js'

const EducationIcons = {
  university: (
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="h-9 w-9">
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5" />
      <path d="M22 10v6" />
    </svg>
  ),

  college: (
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="h-9 w-9">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
      <path d="M9 9h.01M15 9h.01" />
    </svg>
  ),

  school: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="h-9 w-9">
      <path d="M3 21h18" />
      <path d="M5 21V8l7-5 7 5v13" />
      <path d="M9 21v-5h6v5" />
    </svg>
  ),
}

const Education = ({ illustrationSrc, defaultExpandedFirst = false }) => {
  const [expandedId, setExpandedId] = useState(
    defaultExpandedFirst && education?.length
      ? education[0].id
      : null
  )
  const [brokenImages, setBrokenImages] = useState({})
  const sectionId = useId()

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const markImageBroken = (key) => {
    setBrokenImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }

  const crestSrc = illustrationSrc
  const showCrest = Boolean(crestSrc) && !brokenImages.crest

 
return (
    <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-24 border-t border-zinc-800/80 bg-[#0b0c10] px-6 py-24 font-sans text-zinc-100 antialiased selection:bg-zinc-200 selection:text-zinc-900 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              Education
            </p>
            <h2
              id="education-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Academic record
            </h2>
            <div className="mt-5 h-px w-12 bg-zinc-600" aria-hidden="true" />
            <p className="mt-5 text-sm leading-7 text-zinc-400">
              Formal degrees, institutions, and coursework supporting my technical
              and analytical practice.
            </p>

            {showCrest && (
              <div className="mt-8 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60">
                <img
                  src={crestSrc}
                  alt="Academic institution visual"
                  onError={() => markImageBroken('crest')}
                  className="aspect-[4/3] w-full object-cover grayscale contrast-105"
                />
              </div>
            )}
          </div>

          {/* Right: Structured Ledger */}
          <div className="lg:col-span-8">
            <div className="border-t border-zinc-800">
              {education.map((edu, index) => {
                const isExpanded = expandedId === edu.id
                const panelId = `${sectionId}-panel-${edu.id}`
                const imgKey = `logo-${edu.id}`
                const showLogo = Boolean(edu.img) && !brokenImages[imgKey]

                return (
                  <article
                    key={edu.id}
                    className="border-b border-zinc-800 py-7 transition-colors duration-200"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                      <div className="flex min-w-0 items-start gap-4">
                     <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-2 text-violet-300">
  {EducationIcons[edu.icon] || EducationIcons.school}
</div>

                        <div className="min-w-0">
                          <h3 className="text-base font-medium tracking-tight text-white sm:text-lg">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-sm text-zinc-400">
                            {edu.school}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-6 pl-15 sm:justify-end sm:pl-0 sm:text-right">
                        <div className="tabular-nums">
                          {edu.year && (
                            <p className="text-sm font-medium text-zinc-200 tabular-nums">
                              {edu.year}
                            </p>
                          )}

                          {edu.percentage && (
                            <p className="mt-1 text-xs font-medium text-emerald-400 tabular-nums">
                              {edu.percentage}
                            </p>
                          )}
                        </div>

                        {edu.desc && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(edu.id)}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            className="cursor-pointer border-b border-zinc-600 pb-0.5 text-xs font-medium text-zinc-300 transition hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c10]"
                          >
                            {isExpanded ? 'Less' : 'Notes'}
                          </button>
                        )}
                      </div>
                    </div>

                    {edu.desc && (
                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                          }`}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-4 max-w-2xl border-l border-zinc-700 pl-4 text-sm leading-7 text-zinc-400 sm:ml-15">
                            {edu.desc}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education