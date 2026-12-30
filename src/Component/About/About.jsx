import { useEffect, useState } from 'react'
import Tilt from 'react-parallax-tilt'
import profileImage from '../../assets/aboutImg.png'

const ROLES = [
  'Senior Android Developer',
  'Android Team Lead',
  'Kotlin & Java Specialist',
  'Mobile Application Architect',
]

const STATS = [
  {
    id: 'exp',
    value: '6+',
    label: 'Years Experience',
    position: 'md:-left-12 md:top-[15%] lg:-left-16',
    delay: '0s',
    paths: ['M12 6v6l4 2'],
    circle: { cx: 12, cy: 12, r: 9 },
  },
  {
    id: 'projects',
    value: '10+',
    label: 'Apps & Projects',
    position: 'md:-left-12 md:bottom-[15%] lg:-left-[60px]',
    delay: '1.2s',
    paths: ['m9 12 2 2 4-4'],
    circle: { cx: 12, cy: 12, r: 9 },
  },
  {
    id: 'awards',
    value: '3+',
    label: 'Awards',
    position: 'md:-right-12 md:top-[15%] lg:-right-5',
    delay: '0.6s',
    paths: [
      'M12 15l-3.5 2 1-4-3-2.5 4-.3L12 6l1.5 4.2 4 .3-3 2.5 1 4z',
      'M8 19l-1 3 5-2 5 2-1-3',
    ],
  },
  {
    id: 'tech',
    value: '15+',
    label: 'Technologies',
    position: 'md:-right-12 md:bottom-[15%] lg:-right-14',
    delay: '1.8s',
    paths: ['m16 18 6-6-6-6', 'M8 6l-6 6 6 6', 'm14 4-4 16'],
  },
]

const SKILLS = [
  { name: 'Kotlin', level: 'Primary' },
  { name: 'Java', level: 'Core' },
  { name: 'Jetpack Compose', level: 'UI' },
  { name: 'Android SDK', level: 'Core' },
  { name: 'MVVM', level: 'Architecture' },
  { name: 'Clean Architecture', level: 'Architecture' },
  { name: 'Coroutines & Flow', level: 'Async' },
  { name: 'Room Database', level: 'Storage' },
]

const StatIcon = ({ stat }) => (
  <svg
    className="h-4 w-4 text-violet-300"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {stat.circle && (
      <circle
        cx={stat.circle.cx}
        cy={stat.circle.cy}
        r={stat.circle.r}
      />
    )}
    {stat.paths.map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
)


export function ProfileOrbitShowcase() {
  return (
    <div className="relative mx-auto flex w-full max-w-[580px] flex-col items-center justify-center py-6 md:py-10">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-violet-600/20 via-fuchsia-500/10 to-indigo-500/20 blur-3xl"
      />

      {/* Center Portrait */}
      <div className="relative z-10 mx-auto flex w-full justify-center">
        <Tilt
          tiltMaxAngleX={7}
          tiltMaxAngleY={7}
          perspective={1200}
          scale={1.02}
          transitionSpeed={900}
          gyroscope={false}
        >
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80">

            {/* Background Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 via-purple-500 to-indigo-500 opacity-30 blur-2xl" />

            {/* Gradient Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-400 via-purple-600 to-indigo-500 p-[3px] shadow-[0_0_35px_rgba(139,92,246,0.25)]">

              <div className="h-full w-full overflow-hidden rounded-full border-4 border-[#0b0c10] bg-gradient-to-br from-[#24203b] to-[#111827]">
                <img
                  src={profileImage}
                  alt="Rahul Kumar - Senior Android Developer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-full w-full rounded-full object-cover object-[center_12%]"
                />
              </div>
            </div>
          </div>
        </Tilt>
      </div>

      {/* Desktop Floating Stats */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
        {STATS.map((stat) => (
          <div
            key={stat.id}
            style={{ animationDelay: stat.delay }}
            className={`orbit-float group absolute z-20 ${stat.position} flex items-center gap-3 rounded-2xl border border-white/12 bg-[#12121d]/90 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/55`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15">
              <StatIcon stat={stat} />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-bold text-white">
                {stat.value}
              </div>
              <div className="text-[11px] font-medium text-gray-400">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Stats */}
      <div className="mt-7 grid w-full grid-cols-2 gap-3 md:hidden">
        {STATS.map((stat) => (
          <div
            key={stat.id}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#12121d]/90 p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15">
              <StatIcon stat={stat} />
            </div>
            <div className="leading-tight">
              <div className="text-base font-bold text-white">
                {stat.value}
              </div>
              <div className="text-[11px] text-gray-400">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


const About = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    const isComplete = !isDeleting && displayedText === currentRole
    const delay = isComplete ? 1900 : isDeleting ? 40 : 80

    const timer = setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true)
        return
      }

      if (isDeleting && displayedText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
        return
      }

      setDisplayedText(
        isDeleting
          ? displayedText.slice(0, -1)
          : currentRole.slice(0, displayedText.length + 1)
      )
    }, delay)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#090910] px-6 pt-10 pb-16 font-sans text-white sm:px-10 sm:pt-12 sm:pb-20 lg:px-20 lg:pt-16 lg:pb-24"
    >
      <style>{`
        @keyframes orbitFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .orbit-float {
          animation: orbitFloat 5.5s ease-in-out infinite;
        }
        .orbit-float:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_60%,transparent_100%)]"
      />

      {/* Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-violet-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-24">

          {/* Left Column: Introduction */}
          <div className="order-2 lg:order-1 lg:col-span-7">

            <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-10 bg-gradient-to-r from-violet-500 to-fuchsia-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-300">
                HELLO THERE 👋
              </span>
            </div>

            <h1
              id="about-heading"
              className="text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-left lg:text-6xl"
            >
              <span className="bg-gradient-to-r from-white via-white to-violet-200 bg-clip-text text-transparent">
                Rahul Kumar
              </span>
            </h1>

            {/* Animated Professional Title */}
            <div className="mt-6 flex justify-center lg:justify-start">
              <div className="inline-flex min-h-12 items-center gap-3 px-1 py-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />

                <span className="text-sm font-medium text-gray-400">
                  I'm a
                </span>

                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-base font-bold tracking-wide text-transparent sm:text-lg">
                  {displayedText}
                </span>

                <span
                  aria-hidden="true"
                  className="h-5 w-[2px] animate-pulse rounded-full bg-violet-400"
                />
              </div>
            </div>

            {/* Professional Bio */}
            <div className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-gray-300/90 sm:text-base lg:mx-0 lg:text-left">
              <p>
                Senior Android Developer & Team Lead with 6+ years of
                experience building scalable Android applications using
                Kotlin, Java, and modern Android technologies.
              </p>
            </div>

            {/* Core Technologies */}
            <div className="mt-6">
              <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400 lg:text-left">
                Android Tech Stack
              </p>

              <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/10"
                  >
                    <span className="h-1 w-1 rounded-full bg-violet-400" />

                    <span className="font-medium text-gray-200">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

              <a
                href="https://drive.google.com/file/d/1TlRquDX_SSum7-2txC7zesM7a_yATUpm/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/35"
              >
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M12 15V3" />
                </svg>
                Download Resume
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-gray-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10"
              >
                Contact Me
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>

            </div>
          </div>

          {/* Right Column: Profile Showcase */}
          <div className="order-1 flex w-full items-center justify-center lg:order-2 lg:col-span-5">
            <ProfileOrbitShowcase />
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
