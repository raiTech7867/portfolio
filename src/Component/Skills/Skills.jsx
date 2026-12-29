
import React, { useMemo, useState } from 'react'
import { SkillsInfo } from '../../constant.js'

const PROJECTS = [
  {
    id: 1,
    title: 'Personal Portfolio',
    description:
      'Designed and developed my personal portfolio using React.js to showcase my professional experience, Android development skills, technical expertise, and projects. Built with a responsive and modern UI.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS'],
    type: 'Frontend Project',
    icon: '⚛️',
  },
  {
    id: 2,
    title: 'Notes Management Application',
    description:
      'Developed a full-featured Notes Management application using Java and Spring Boot. Implemented user signup, login, JWT token generation and authentication, along with complete CRUD operations to create, view, update, and delete notes.',
    technologies: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'JWT Authentication',
    ],
    type: 'Backend Project',
    icon: '☕',
  },
]

const Skills = ({
  aboutSummary =
    "I'm a Senior Android Developer and Team Lead with 6+ years of experience building scalable, reliable, and user-friendly Android applications. My core expertise includes Kotlin, Java, Android SDK, and modern Android development. I'm also continuously expanding my technical knowledge by exploring React.js and backend development with Java and Spring Boot through hands-on projects.",
  onMoreAboutClick,
}) => {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...SkillsInfo.map((c) => c.title)],
    []
  )

  const visibleSkills = useMemo(() => {
    const groups =
      activeCategory === 'All'
        ? SkillsInfo
        : SkillsInfo.filter((c) => c.title === activeCategory)

    return groups.flatMap((group) =>
      group.skills.map((skill) => ({
        ...skill,
        category: group.title,
        level:
          typeof skill.level === 'number' ? skill.level : 85,
      }))
    )
  }, [activeCategory])

  return (
    <section
    id="skills"
  aria-labelledby="about-heading"
    className="relative overflow-hidden scroll-mt-24 bg-[#090910] px-6 pt-10 pb-16 font-sans text-white sm:px-10 sm:pt-12 sm:pb-20 lg:px-20 lg:pt-16 lg:pb-24"
>
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* About Me and Skills */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">

          {/* Left Column: About Me */}
          <div className="lg:col-span-4">

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              Introduction
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              About Me
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-[15px]">
              {aboutSummary}
            </p>

            {/* Professional Highlights */}
            <div className="mt-8 space-y-4">

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10">
                  <span className="text-lg">📱</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Android Development
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    6+ years of experience building Android applications.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10">
                  <span className="text-lg">👨‍💻</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Team Leadership
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Experience mentoring developers, reviewing code,
                    and coordinating development activities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10">
                  <span className="text-lg">🚀</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Continuous Learning
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Exploring React.js, Spring Boot, and full-stack
                    application development.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Skills */}
          <div className="lg:col-span-8">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                  Technical Expertise
                </span>

                <h2
                  id="skills-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  My Skills
                </h2>
              </div>

              {categories.length > 2 && (
                <div
                  role="tablist"
                  aria-label="Skill categories"
                  className="flex flex-wrap gap-1.5"
                >
                  {categories.map((category) => {
                    const isActive =
                      activeCategory === category

                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-violet-600 text-white'
                            : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-violet-400/40 hover:text-slate-200'
                        }`}
                      >
                        {category}
                      </button>
                    )
                  })}
                </div>
              )}

            </div>

            {/* Skills Progress Bars */}
            <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">

              {visibleSkills.map((skill) => {
                const clampedLevel = Math.max(
                  0,
                  Math.min(100, skill.level)
                )

                return (
                  <div
                    key={`${skill.category}-${skill.name}`}
                    className="group flex items-center gap-4"
                  >

                    {/* Skill Logo */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#121624] p-2 shadow-sm transition-colors duration-200 group-hover:border-violet-400/50">
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* Skill Name and Progress */}
                    <div className="min-w-0 flex-1">

                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-sm font-medium text-slate-100 sm:text-[15px]">
                          {skill.name}
                        </span>

                        <span className="shrink-0 text-xs font-medium text-slate-400 tabular-nums sm:text-sm">
                          {clampedLevel}%
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={skill.name}
                        aria-valuenow={clampedLevel}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-400 transition-all duration-700 ease-out"
                          style={{
                            width: `${clampedLevel}%`,
                          }}
                        />
                      </div>

                    </div>
                  </div>
                )
              })}

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills
