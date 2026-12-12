import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Bot,
  Search,
  GitFork,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  Globe,
  Database,
  Layers,
  Heart,
} from 'lucide-react';

const developer = {
  name: 'Rushikesh Yadav',
  title: 'Full-Stack & AI Application Developer',
  github: 'https://github.com/rushiyadav9179',
  linkedin: 'https://www.linkedin.com/in/rushikesh-yadav-b7353a24b/',
  portfolio: '',
};

const skills = [
  'React',
  'TypeScript',
  'Java',
  'Node.js',
  'PostgreSQL',
  'Generative AI',
  'Agentic AI',
  'LLMs',
  'RAG',
  'Vector Databases',
];

const services = [
  {
    icon: Globe,
    title: 'Business Websites',
    description: 'Modern, personalized websites.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Applications',
    description: 'End-to-end web solutions.',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Powered Applications',
    description: 'Generative AI and LLM integration.',
  },
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    description: 'Intelligent automated workflows.',
  },
  {
    icon: Database,
    title: 'Backend & Database Systems',
    description: 'Secure APIs and scalable databases.',
  },
  {
    icon: Search,
    title: 'RAG & Intelligent Search',
    description: 'Context-aware AI assistants.',
  },
];

function FloatingServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  const Icon = service.icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6, scale: 1.045 }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 22,
      }}
      className="group relative isolate order-2 flex h-full flex-col items-center text-center lg:items-start lg:text-left rounded-[24px] border border-[#E8D8CB]/70 bg-[#F8F2E8] p-3 lg:p-4 transition-[background-color,border-color,box-shadow] duration-500 hover:z-20 hover:border-[#E98CA8] hover:bg-[#FFF9EF] hover:shadow-[0_0_28px_rgba(233,140,168,0.38),0_12px_35px_rgba(255,229,143,0.35)] active:border-[#E98CA8] sm:p-5"
    >
      {/* Hover-only glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-[26px] bg-gradient-to-br from-[#F9B8CE]/40 to-[#FFE58F]/40 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="mb-2 flex h-8 w-8 lg:mb-3 lg:h-10 lg:w-10 items-center justify-center rounded-xl bg-[#EDE3D0] text-[#896B59] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#FFE58F] group-hover:text-[#4A2C0A] group-hover:shadow-[0_0_15px_rgba(255,229,143,0.65)] motion-reduce:transform-none">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      <h4 className="text-sm font-semibold text-[#725943] transition-colors duration-300 group-hover:text-[#4A2C0A]">
        {service.title}
      </h4>

      <p className="mt-2 hidden text-xs leading-relaxed text-[#896B59] lg:block">
        {service.description}
      </p>
    </motion.div>
  );
}

export function DeveloperShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="developer"
      data-section="developer"
      aria-labelledby="developer-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFF9EF] via-[#FFF5E8] to-[#FCE4EF] py-8 sm:py-14 lg:py-16"
    >
      {/* Soft decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#FFE58F]/30 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#F9B8CE]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-5 max-w-2xl lg:mb-8 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAB9CB] bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A14F6D]">
            <Sparkles size={13} />
            Behind the digital bloom
          </div>

          <h2
            id="developer-heading"
            className="font-display text-2xl leading-tight text-[#4A2C0A] sm:text-4xl lg:text-5xl"
          >
            Handcrafted flowers.
            <br />
            <span className="italic text-[#B45B7C]">
              Thoughtfully crafted code.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#896B59] sm:text-base">
            Meet the developer behind the digital experience of Bloom With Me.
          </p>
        </motion.div>

        {/* Floating developer showcase layout */}
        <div className="relative grid grid-cols-2 items-center gap-3 lg:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)_minmax(0,1fr)]">

          {/* Left floating services */}
          <div className="order-2 contents lg:order-1 lg:grid lg:grid-cols-1 lg:gap-6">
            {[services[0], services[1], services[4]].map((service) => (
              <FloatingServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>

        {/* Developer introduction */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative order-1 col-span-2 lg:order-2 lg:col-span-1 rounded-[32px] border border-[#EAB9CB] bg-white/75 p-4 lg:p-6 shadow-[0_15px_60px_rgba(74,44,10,0.06)] sm:p-7"
        >
          <div className="grid items-center gap-4">

            {/* Developer identity */}
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-24 w-24 lg:h-36 lg:w-36 items-center justify-center rounded-[32px] border-4 border-white bg-gradient-to-br from-[#FFE58F] to-[#F9B8CE] shadow-lg">
                <img
  src={`${import.meta.env.BASE_URL}images/developer.webp`}
  alt="Rushikesh Yadav"
  loading="lazy"
  decoding="async"
  className="h-full w-full rounded-[28px] object-cover object-[50%_25%]"
/>

                <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#F9B8CE]">
                  <Heart size={17} className="text-[#A14F6D]" />
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl lg:mt-5 lg:text-2xl text-[#4A2C0A]">
                {developer.name}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#A14F6D]">
                {developer.title}
              </p>

              {/* Professional links */}
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8D8CB] bg-white px-4 py-2 text-xs font-semibold text-[#4A2C0A] transition-colors hover:bg-[#FFF3C4]"
                >
                  <GitFork size={16} />
                  GitHub
                </a>

                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#EAB9CB] bg-[#FCE4EF] px-4 py-2 text-xs font-semibold text-[#A14F6D] transition-colors hover:bg-[#F9B8CE]"
                >
                  <BriefcaseBusiness size={16} />
                  LinkedIn
                </a>

                {developer.portfolio && (
                  <a
                    href={developer.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8D8CB] bg-white px-4 py-2 text-xs font-semibold text-[#4A2C0A]"
                  >
                    <Globe size={16} />
                    Portfolio
                  </a>
                )}
              </div>
            </div>

            {/* About the developer */}
            <div className="text-center">
              

              <h3 className="font-display text-2xl leading-snug text-[#4A2C0A] sm:text-3xl">
                Where code meets intelligence.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#896B59] sm:text-base">
                Building modern web applications, intelligent AI solutions and scalable backend systems.
              </p>

              

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#EAB9CB]/60 bg-[#FCE4EF]/70 px-3 py-1.5 text-xs font-medium text-[#A14F6D]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          </motion.div>

          {/* Right floating services */}
          <div className="order-3 contents lg:grid lg:grid-cols-1 lg:gap-6">
            {[services[2], services[3], services[5]].map((service) => (
              <FloatingServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>
        </div>

        {/* Business enquiry CTA */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 lg:mt-6 lg:gap-6 rounded-[28px] border border-[#EAB9CB] bg-gradient-to-r from-[#FCE4EF] to-[#FFF3C4] p-4 text-center sm:p-9 lg:flex-row lg:text-left">
          <div>
            <h3 className="font-display text-2xl text-[#4A2C0A] sm:text-3xl">
              Have a small business with a big dream?
            </h3>

            <p className="mt-2 hidden max-w-xl text-sm leading-relaxed lg:block text-[#896B59]">
              Whether you need a beautiful business website, a custom
              web application or an intelligent AI-powered solution,
              let's turn your ideas into reality.
            </p>
          </div>

          <a
            href={developer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#4A2C0A] px-6 py-3.5 text-sm font-semibold text-[#FFF9EF] shadow-md transition-colors hover:bg-[#6B4423]"
          >
            Let's build something
            <ArrowUpRight size={18} />
          </a>
        </div>

        <p className="mt-4 flex items-center justify-center lg:mt-7 gap-1.5 text-center text-xs text-[#896B59]">
          Designed and developed with
          <Heart size={12} className="fill-[#E98CA8] text-[#E98CA8]" />
          by Rushikesh Yadav
        </p>
      </div>
    </section>
  );
}