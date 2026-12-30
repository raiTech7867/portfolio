import React, { useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '../../constant.js'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'personal', label: 'Personal Project' },
]
const normalizeCategory = (project) => {
  const raw = String(project.category ?? project.type ?? '').toLowerCase()
  if (raw.includes('commercial') || raw.includes('commercial')) {
    return 'commercial'
  }
  if (raw.includes('personal')) return 'personal'
  // Fallback heuristic if category isn't set in constant.js yet
  return project.id % 2 === 0 ? 'personal' : 'commercial'
}

const handleProjectDetails = (project) => {
  if (project.link) {
    window.open(project.link, '_blank', 'noopener,noreferrer')
  }
}

const Work = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const trackRef = useRef(null)
  const [expandedProjects, setExpandedProjects] = useState({})
  const filteredProjects = useMemo(() => {
    const withCategory = projects.map((project, idx) => ({
      ...project,
      _category: normalizeCategory(project),
      _index: idx,
      tags: Array.isArray(project.tags) ? project.tags : [],
    }))

    if (activeCategory === 'all') return withCategory
    return withCategory.filter((project) => project._category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    setActiveIndex(0)
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }, [activeCategory])

  const handleScrollSync = () => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector('[data-project-card]')
    if (!firstCard) return

    const step = firstCard.getBoundingClientRect().width + 24
    const nextIndex = Math.round(el.scrollLeft / Math.max(step, 1))
    setActiveIndex(
      Math.min(Math.max(nextIndex, 0), Math.max(filteredProjects.length - 1, 0))
    )
  }

  const scrollToCard = (index) => {
    const el = trackRef.current
    if (!el) return
    const cards = el.querySelectorAll('[data-project-card]')
    const target = cards[index]
    if (!target) return

    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    })
    setActiveIndex(index)
  }

  const handleSlide = (direction) => {
    const el = trackRef.current
    if (!el || filteredProjects.length === 0) return

    const firstCard = el.querySelector('[data-project-card]')
    const step = (firstCard ? firstCard.getBoundingClientRect().width : 360) + 24

    if (direction === 'next') {
      const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12
      el.scrollTo({
        left: nearEnd ? 0 : el.scrollLeft + step,
        behavior: 'smooth',
      })
    } else {
      const nearStart = el.scrollLeft <= 12
      el.scrollTo({
        left: nearStart ? el.scrollWidth : el.scrollLeft - step,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#090c15] px-6 py-24 font-sans text-white sm:px-10 lg:px-16 lg:py-28"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-violet-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-500/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header + Controls */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Android Showcase
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              My{' '}
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
                Apps &amp; Projects
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => handleSlide('prev')}
              aria-label="Previous projects"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 backdrop-blur-md transition duration-200 hover:-translate-x-0.5 hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white active:scale-95"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSlide('next')}
              aria-label="Next projects"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 backdrop-blur-md transition duration-200 hover:translate-x-0.5 hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white active:scale-95"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* 3 Category Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            const count =
              cat.id === 'all'
                ? projects.length
                : projects.filter((p) => normalizeCategory(p) === cat.id).length

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${isActive
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                  }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-slate-300'
                    }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Carousel Track */}
        <div className="relative">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#121623] p-12 text-center text-sm text-slate-400">
              No projects in this category yet.
            </div>
          ) : (
            <div
              ref={trackRef}
              onScroll={handleScrollSync}
              className="flex items-start snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredProjects.map((project, index) => {
                const isCommercial = project._category === 'commercial'

                return (

                  <article
                    key={project.id}
                    data-project-card
                    className="group relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#151a2b] to-[#101422] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_24px_60px_-20px_rgba(124,58,237,0.35)] sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
                  >
                    {/* Top Border */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Project Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181e30]">

                      <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = "/images/project-placeholder.png";
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101422] via-transparent to-transparent opacity-70"
                      />

                      {/* View Project */}
                      <a
                        href={project.link || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} project`}
                        onClick={(event) => {
                          if (!project.link) event.preventDefault();
                        }}
                        className="absolute bottom-3 right-3.5 inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-[#0b0e17]/90 px-3 py-1.5 text-xs font-semibold text-violet-200 backdrop-blur-md transition-all duration-300 hover:bg-violet-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        View Project <span aria-hidden="true">↗</span>
                      </a>
                    </div>

                    {/* Project Content */}
                    <div className="flex flex-1 flex-col p-6">

                      <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-violet-300">
                        {project.title}
                      </h3>

                      <div className="mt-2">
                        <p
                          className={`text-sm leading-relaxed text-slate-400 ${expandedProjects[project.id] ? '' : 'line-clamp-2'
                            }`}
                        >
                          {project.description}
                        </p>

                        {project.description?.length > 100 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedProjects((prev) => ({
                                ...prev,
                                [project.id]: !prev[project.id],
                              }))
                            }
                            className="mt-2 text-xs font-semibold text-violet-400 transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm"
                            aria-expanded={!!expandedProjects[project.id]}
                          >
                            {expandedProjects[project.id] ? 'Read Less ↑' : 'Read More →'}
                          </button>
                        )}
                      </div>

                      {/* Technology Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>
                  </article>

                )
              })}
            </div>
          )}

          {/* Pagination Dots */}
          {filteredProjects.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {filteredProjects.map((project, idx) => {
                const isCurrent = idx === activeIndex
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    aria-label={`Go to project ${idx + 1}: ${project.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${isCurrent
                      ? 'w-7 bg-violet-400'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Work