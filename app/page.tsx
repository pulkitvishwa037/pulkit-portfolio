"use client";

const navItems = ["About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

const skillGroups = [
  {
    title: "SCCM/MECM",
    items: [
      "SCCM Current Branch",
      "Client Push & Remediation",
      "Collections Management",
      "Software Distribution",
      "Application Deployment",
      "Patch Management",
      "Distribution Points",
      "SQL Reporting",
    ],
  },
  {
    title: "Endpoint Management",
    items: [
      "Microsoft Intune",
      "Windows 10/11",
      "OS Deployment",
      "Task Sequences",
      "Client Health Management",
      "Troubleshooting",
    ],
  },
  {
    title: "Infrastructure",
    items: ["Active Directory", "Azure AD", "DNS", "DHCP", "IIS", "BITS", "SQL Database", "PowerShell"],
  },
  {
    title: "Security & Monitoring",
    items: ["Microsoft Defender XDR", "SCOM", "SolarWinds", "Vulnerability Assessment", "Security Policies"],
  },
  {
    title: "ITSM & Processes",
    items: ["ServiceNow", "ITIL Foundation", "Incident Management", "Change Management", "Problem Management"],
  },
  {
    title: "Operating Systems",
    items: ["Windows Server 2022", "Windows Server 2019", "Windows Server 2012", "Windows 10", "Windows 11"],
  },
];

const experiences = [
  {
    company: "Oracle",
    role: "Senior System Administrator · Noida",
    dates: "Dec 2025 - Present",
    points: [
      "Administer single primary SCCM site supporting 32 Distribution Points and 4 Management Points",
      "Manage endpoint operations for 10,000+ servers and 50,000+ workstations",
      "Maintain 96%+ patch compliance through structured patching and monitoring",
      "Perform SCCM upgrades (latest: 2503) with pre-assessment checks across UAT, DEV, and Prod",
      "Deploy OS images (Windows 10 22H2, Windows 11 24H2) via Task Sequences",
      "Reduced change requests from 200/month to 10/month using Automatic Deployment Rules",
      "Upgraded SCCM servers from Windows Server 2019 to 2022 H2",
    ],
  },
  {
    company: "PureSoftware Pvt. Ltd.",
    role: "Senior System Administrator · Client: Aristocrat",
    dates: "Oct 2024 - Dec 2025",
    points: [
      "Administered single primary SCCM site with 28 Distribution Points and 4 Management Points",
      "Supported 10,000+ servers and 50,000+ workstations with 96%+ patch compliance",
      "Delivered OS deployment, software deployment, and security update rollout",
      "Monitored SCCM health, distribution point content, and replication status",
      "Upgraded SCCM servers from Windows Server 2019 to 2022 H2",
    ],
  },
  {
    company: "Embee Software Pvt. Ltd.",
    role: "Cloud Security Engineer · Client: Volt",
    dates: "May 2024 - Oct 2024",
    points: [
      "Led vulnerability assessment and CEV remediation across 3000+ servers",
      "Improved security posture by implementing security policies via Microsoft Defender XDR",
      "Managed Azure security configurations and Defender XDR alert triaging",
      "Supported SCCM and Intune for patch compliance and application delivery",
    ],
  },
];

const projects = [
  {
    title: "Enterprise SCCM Infrastructure at Scale",
    desc: "Architected and managed enterprise-scale SCCM environment supporting 10,000+ servers and 50,000+ workstations across 32 Distribution Points and 4 Management Points.",
    tags: ["SCCM Current Branch", "Windows Server 2022", "SQL Database", "PowerShell"],
    metrics: ["10,000+ servers managed", "50,000+ workstations supported", "32 Distribution Points", "4 Management Points"],
  },
  {
    title: "Patch Compliance Excellence Program",
    desc: "Implemented comprehensive patch management strategy achieving and maintaining 96%+ compliance across enterprise infrastructure through automated deployment rules and proactive monitoring.",
    tags: ["SCCM Patching", "Automatic Deployment Rules", "SQL Reporting", "Monitoring Tools"],
    metrics: ["96%+ patch compliance", "Reduced change requests by 95%", "Monthly automated patching cycles", "Realtime compliance monitoring"],
  },
  {
    title: "SCCM Infrastructure Modernization",
    desc: "Led comprehensive SCCM upgrade to version 2503 and migrated SCCM servers from Windows Server 2019 to 2022 H2 across production, UAT, and DEV environments with zero downtime.",
    tags: ["SCCM 2503", "Windows Server 2022", "Migration Planning", "Pre-Assessment Tools"],
    metrics: ["Upgraded to SCCM 2503", "Migrated to Server 2022 H2", "Zero downtime migration", "Multi-environment rollout"],
  },
  {
    title: "Change Management Automation",
    desc: "Revolutionized change management process by implementing Automatic Deployment Rules, reducing monthly change requests from 200 to 10 while maintaining service quality and compliance.",
    tags: ["Automatic Deployment Rules", "SCCM Automation", "ServiceNow Integration", "PowerShell"],
    metrics: ["200 -> 10 change requests/month", "95% reduction in manual changes", "Maintained compliance standards", "Automated monthly updates"],
  },
  {
    title: "Multi-Environment SCCM Ecosystem",
    desc: "Built complete SCCM infrastructure in UAT and DEV environments for testing applications, OS patches, and operating system deployment before production rollout.",
    tags: ["SCCM Infrastructure", "Environment Management", "Testing Protocols", "AD Integration"],
    metrics: ["3 parallel environments", "Production-grade testing", "Reduced production issues", "Streamlined deployment process"],
  },
  {
    title: "Security Posture Enhancement",
    desc: "Led vulnerability assessment and remediation across 3000+ servers, implementing security policies via Microsoft Defender XDR to significantly improve organizational security posture.",
    tags: ["Microsoft Defender XDR", "Azure Security", "Vulnerability Assessment", "CEV Remediation"],
    metrics: ["3000+ servers secured", "Comprehensive vulnerability fixes", "Implemented XDR policies", "Enhanced security posture"],
  },
];

const certifications = [
  { icon: "◌", title: "ITIL Foundation", org: "AXELOS" },
  { icon: "☁", title: "Oracle Cloud Infrastructure 2025 Certified Foundation Associate", org: "Oracle" },
  { icon: "⚙", title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate", org: "Oracle" },
  { icon: "🛡", title: "Ethical Hacking & Information Security", org: "NIELIT" },
];

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-blue-500/70 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-300">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{children}</h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-cyan-400" />
    </div>
  );
}

function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-6 md:px-8">
        <div className="text-[22px] font-extrabold tracking-tight text-white">PV</div>
        <nav className="hidden gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[14px] font-medium text-zinc-300 transition hover:text-white">
              {item}
            </a>
          ))}
        </nav>
        <div className="text-xl text-yellow-400" aria-label="theme toggle" title="Theme">
          ☼
        </div>
      </div>
    </header>
  );
}

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(59,130,246,0.03)] ${className}`}>{children}</div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050914] text-white">
      <NavBar />

      {/* Hero */}
      <section id="about" className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(14,32,79,0.55),rgba(5,9,20,1)_55%)] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <div className="inline-flex rounded-md border border-blue-500/60 bg-[#091b3c] px-4 py-2 text-[13px] font-bold text-blue-300 shadow-[0_0_0_1px_rgba(59,130,246,0.05)]">
              8+ Years in IT Infrastructure
            </div>

            <h1 className="mt-8 text-[40px] font-extrabold leading-none tracking-tight text-white md:text-[64px]">
              PULKIT VISHWAKARMA
            </h1>
            <div className="mt-3 text-[28px] font-extrabold leading-tight md:text-[54px]">
              <span className="bg-gradient-to-r from-[#2f6bff] via-[#1d91ff] to-[#27c8ff] bg-clip-text text-transparent">
                Cyber security Professional
              </span>
            </div>
            <p className="mt-1 text-[22px] font-medium text-[#b9b3a8] md:text-[29px]">
              Endpoint security and vulnerability management
            </p>

            <div className="mt-10">
              <div className="text-[18px] font-semibold text-white/90">Tools Expertise:</div>
              <div className="mt-4 flex flex-wrap justify-center gap-3 md:gap-4">
                <Chip>1. Microsoft Defender XDR</Chip>
                <Chip>2. SCCM / MECM</Chip>
                <Chip>3. Vulnerability Management</Chip>
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-[760px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              {[
                ["8+", "Years Experience"],
                ["10K+", "Servers Managed"],
                ["50K+", "Workstations"],
                ["96%+", "Patch Compliance"],
              ].map(([num, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-[#0b0e16] px-5 py-6 text-center shadow-[0_0_0_1px_rgba(255,255,255,0.01)]">
                  <div className="mx-auto mb-4 text-3xl text-[#4ea0ff]">▣</div>
                  <div className="text-[34px] font-extrabold leading-none text-white">{num}</div>
                  <div className="mt-2 text-[14px] text-zinc-400">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-[#2e6ef7] px-7 py-3 text-[14px] font-bold text-white transition hover:bg-[#2563eb]">
                ✉ Get In Touch
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-md border border-[#2e6ef7] px-7 py-3 text-[14px] font-bold text-[#7fb0ff] transition hover:bg-[#0d1f44]">
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-[#0b0f19] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>About Me</SectionTitle>
          <div className="mx-auto max-w-[850px] rounded-xl border border-white/10 bg-[#090909] p-8 md:p-10">
            <p className="text-[17px] leading-8 text-zinc-300">
              SCCM/MECM Engineer with over 8 years of hands-on experience in enterprise endpoint administration, patch management, software deployment, and infrastructure support. Proven track record of managing environments supporting 10,000+ servers and 50,000+ workstations, maintaining 96%+ patch compliance, and driving operational excellence across complex IT infrastructures.
            </p>
            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="text-[18px] font-bold text-white">Education</h3>
              <div className="mt-5 space-y-6">
                <div className="flex gap-4">
                  <div className="text-[#53a5ff]">🎓</div>
                  <div>
                    <div className="font-bold text-white">B.Tech in Computer Science</div>
                    <div className="text-[14px] text-zinc-400">Krishna Engineering College, UPTU • 66.7%</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#53a5ff]">🎓</div>
                  <div>
                    <div className="font-bold text-white">Senior Secondary</div>
                    <div className="text-[14px] text-zinc-400">Greenfields Public School • 75.5%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-[#0a0a0a] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>Technical Skills</SectionTitle>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <Panel key={group.title} className="p-6 md:p-7">
                <h3 className="text-[19px] font-bold text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-[#0b0f19] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>Professional Experience</SectionTitle>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <Panel key={exp.company} className="px-6 py-6 md:px-8 md:py-7">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[22px] font-extrabold text-white">
                      <span className="text-[#53a5ff]">▣</span>
                      {exp.company}
                    </div>
                    <div className="mt-1 text-[15px] text-zinc-300">{exp.role}</div>
                  </div>
                  <div className="inline-flex w-fit items-center rounded-md border border-[#2e6ef7] px-3 py-1 text-[12px] font-semibold text-[#87b5ff]">
                    📅 {exp.dates}
                  </div>
                </div>
                <ul className="mt-6 space-y-4 pl-5 text-[15px] leading-7 text-zinc-300">
                  {exp.points.map((point) => (
                    <li key={point} className="relative before:absolute before:-left-5 before:top-0 before:text-[#79b5ff] before:content-['▸']">
                      {point}
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-[#090909] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>Key Projects & Achievements</SectionTitle>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, idx) => (
              <Panel key={project.title} className="p-5 md:p-6">
                <div className="flex h-full flex-col">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#111b35] text-[#5ca4ff]">
                    {idx % 3 === 0 ? "⌗" : idx % 3 === 1 ? "🛡" : "↗"}
                  </div>
                  <h3 className="text-[18px] font-bold leading-6 text-white">{project.title}</h3>
                  <p className="mt-3 text-[14px] leading-6 text-zinc-300">{project.desc}</p>
                  <div className="mt-5">
                    <div className="text-[13px] font-bold text-white">Technologies:</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Chip key={tag}>{tag}</Chip>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5">
                    <div className="text-[13px] font-bold text-white">Key Metrics:</div>
                    <ul className="mt-3 space-y-2 text-[13px] leading-6 text-zinc-300">
                      {project.metrics.map((metric) => (
                        <li key={metric} className="flex gap-2">
                          <span className="text-[#79b5ff]">✓</span>
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="bg-[linear-gradient(180deg,#0b1220_0%,#0b1220_50%,#090909_50%,#090909_100%)] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>Certifications</SectionTitle>
          <div className="mx-auto grid max-w-[930px] gap-5 md:grid-cols-2 xl:grid-cols-4">
            {certifications.map((cert) => (
              <Panel key={cert.title} className="flex min-h-[120px] flex-col items-center justify-center px-5 py-6 text-center">
                <div className="mb-4 text-4xl text-[#5ba3ff]">{cert.icon}</div>
                <div className="text-[14px] font-semibold leading-5 text-zinc-200">{cert.title}</div>
                <div className="mt-2 text-[12px] font-bold text-white">{cert.org}</div>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#090909] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle>Get In Touch</SectionTitle>
          <p className="mx-auto mb-12 max-w-[700px] text-center text-[14px] leading-6 text-zinc-300">
            Interested in discussing SCCM/MECM solutions or infrastructure opportunities? Feel free to reach out!
          </p>

          <div className="mx-auto max-w-[430px] rounded-xl border border-white/10 bg-[#0a0a0a] p-5 md:p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[12px] font-semibold text-white">Name *</span>
                <input className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#2e6ef7]" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[12px] font-semibold text-white">Email *</span>
                <input className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#2e6ef7]" placeholder="your.email@example.com" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-[12px] font-semibold text-white">Subject *</span>
              <input className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#2e6ef7]" placeholder="What would you like to discuss?" />
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-[12px] font-semibold text-white">Message *</span>
              <textarea className="min-h-[120px] w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#2e6ef7]" placeholder="Your message..." />
            </label>
            <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#2e6ef7] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#2563eb]">
              ✈ Send Message
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080d18] px-6 py-4 text-center text-[12px] text-zinc-300">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-3">Built with ❤️ by Pulkit Vishwakarma</div>
          <div className="mx-auto flex max-w-fit items-center gap-3 rounded-full bg-[#1a2235] px-4 py-2 text-[12px] text-zinc-200">
            <span>Frontend Preview Only. Please wake servers to enable backend functionality.</span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">Wake up servers</span>
          </div>
        </div>
      </footer>
    </main>
  );
}