"use client"

import { Github, Linkedin, Mail, ExternalLink, Code, Database, Globe, Award, Phone} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function Portfolio() {
  const skills = {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    backend: ["Python", "Django", "Go", "Gin", "FastAPI", "Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
    tools: ["Git", "Docker", "vitest", "AWS", "v0", "VS Code", "n8n", "Postman"],
  }

  const projects = [
    {
      title: "Anambra State Telehealth Connect",
      description:
        "Full-stack telehealth solution built with React and Django. Features include user authentication, medical encounters, drug recommendations, video calls, and admin dashboard.",
      tech: ["React", "Django", "PostgreSQL", "Docker", "Tailwind CSS"],
      github: null,
      live: "mailto:samuelomoyele777@gmail.com?subject=Demo Request&body=Hi, I would like to request a demo for Anambra State Telehealth Connect",
      image: "/images/projects/anambra.png",
      isPrivate: true,
      requiresAuth: true,
    },
    {
      title: "Ijeawele Investment Platform",
      description:
        "Ijeawele is a digital investment platform that allows users to invest in various assets and automatically receive profits based on their chosen payout frequency (weekly, monthly, or yearly). I designed and implemented an asynchronous profit distribution system using Celery with Redis, ensuring accurate, timely payouts without manual intervention.",
      tech: ["React", "Django", "PostgreSQL", "Celery", "TypeScript", "Docker"],
      github: null,
      live: "https://ijeaweleinvest.com/signin",
      image: "/images/projects/ijeawele.png",
      isPrivate: true,
      requiresAuth: false,
    },
    {
      title: "24Telemed",
      description:
        "Built a remote healthcare solution enabling patients to connect with licensed doctors via secure video consultations. Developed backend APIs for appointments, medical records, and payment processing, with real-time updates and notifications.",
      tech: ["React", "Django", "Charts", "Paystack", "PostgreSQL"],
      github: null,
      live: "mailto:samuelomoyele777@gmail.com?subject=Demo Request&body=Hi, I would like to request a demo for 24Telemed",
      image: "/images/projects/telemed.png",
      isPrivate: true,
      requiresAuth: true,
    },
    {
      title: "Africa Energy Transition Analysis",
      description:
        "Analyzed energy consumption and transition scenarios for Africa using datasets containing projections from 2020–2100 under multiple policy pathways (BAU, NZ50, NZ70, NZ100). The dataset included multiple energy sources and sector-based usage patterns.",
      tech: ["Excel", "Python", "Pandas", "Numpy", "Matplotlib"],
      github: null,
      live: "mailto:samuelomoyele777@gmail.com?subject=Demo Request&body=Hi, I would like to request a demo for Africa Energy Transition Analysis",
      image: "/images/projects/data.png",
      isPrivate: true,
      requiresAuth: true,
    },
    {
      title: "Imieti Online Agency",
      description:
        "A digital platform that connects brands and event organizers with professional models and ushers for events, promotions, and campaigns. I designed and developed the system to streamline talent discovery, booking, and contracting, ensuring clients can easily access top-tier professionals for fashion shows, product launches, corporate events, and brand activations.",
      tech: ["Next. Js", "FastApi", "TypeScript", "Docker", "Tailwind CSS"],
      github: "https://github.com/flexy777/imieti",
      live: "mailto:samuelomoyele777@gmail.com?subject=Demo Request&body=Hi, I would like to request a demo for Imieti Online Agency",
      image: "/images/projects/imieti.png",
      isPrivate: false,
      requiresAuth: true,
    },
  ]

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Bowen University",
      year: "2018 - 2022",
      description: "Graduated with Second Class (Upper) Honors. Specialized in Software Engineering and Data Analysis.",
    },
  ]

  const certificates = [
    {
      name: "The Complete 2022 Web Development Bootcamp",
      issuer: "Udemy",
      year: "2022",
      credentialId: "UC-1bb4cf3c-80df-4a47-8e6d-38b760a7d0cd",
    },
    {
      name: "Python Django 2021 - Complete Course ",
      issuer: "Udemy",
      year: "2021",
      credentialId: "META-REACT-2023-456",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="font-bold text-xl text-slate-900 dark:text-white">Omoyele Samuel</div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#about"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Projects
              </a>
              <a
                href="#education"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Education
              </a>
              <a
                href="#contact"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img
              src="/images/profile.png"
              alt="Omoyele Samuel"
              className="w-full h-full object-cover"
            />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">Omoyele Samuel</h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-6">Full-Stack Software Engineer</p>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Passionate about creating exceptional digital experiences with React and Python. I build scalable web
              applications that solve real-world problems.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Link href={"mailto:samuelomoyele777@gmail.com"}>
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white">
              <Mail className="w-4 h-4 mr-2" />
              Get In Touch
            </Button>
            </Link>
            <Button variant="outline" size="lg" asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Resume
              </a>
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/flexy777"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/omoyele-samuel-770244199/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="container text-justify mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                I'm a passionate full-stack software engineer with expertise in modern web technologies. I specialize in
                React for frontend development and Python for backend solutions, creating seamless user experiences
                backed by robust server-side architecture.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                With a strong foundation in computer science and hands-on experience in building scalable applications,
                I enjoy tackling complex problems and turning ideas into reality through code.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or
                sharing knowledge with the developer community.
              </p>
            </div>
<div className="flex justify-center">
              <div className="relative w-80 h-80 rounded-lg overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 dark:from-slate-800 dark:via-blue-800 dark:to-purple-800">
                {/* Animated background elements */}
                <div className="absolute inset-0">
                  {/* Floating code snippets */}
                  <div className="absolute top-4 left-4 text-green-400 text-xs font-mono opacity-70 animate-pulse">
                    {"<React />"}
                  </div>
                  <div
                    className="absolute top-12 right-8 text-blue-400 text-xs font-mono opacity-60 animate-bounce"
                    style={{ animationDelay: "0.5s" }}
                  >
                    def python():
                  </div>
                  <div
                    className="absolute top-20 left-12 text-yellow-400 text-xs font-mono opacity-80 animate-pulse"
                    style={{ animationDelay: "1s" }}
                  >
                    {"{ API }"}
                  </div>
                  <div
                    className="absolute top-32 right-4 text-purple-400 text-xs font-mono opacity-70 animate-bounce"
                    style={{ animationDelay: "1.5s" }}
                  >
                    npm install
                  </div>
                  <div
                    className="absolute bottom-20 left-6 text-cyan-400 text-xs font-mono opacity-60 animate-pulse"
                    style={{ animationDelay: "2s" }}
                  >
                    git commit
                  </div>
                  <div
                    className="absolute bottom-12 right-12 text-pink-400 text-xs font-mono opacity-80 animate-bounce"
                    style={{ animationDelay: "2.5s" }}
                  >
                    {"</div>"}
                  </div>

                  {/* Geometric shapes */}
                  <div className="absolute top-16 left-20 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                  <div
                    className="absolute top-28 right-16 w-3 h-3 bg-blue-400 rounded-full animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                  <div
                    className="absolute bottom-24 left-16 w-2 h-2 bg-purple-400 rounded-full animate-ping"
                    style={{ animationDelay: "2s" }}
                  ></div>
                  <div
                    className="absolute bottom-32 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  ></div>

                  {/* Circuit-like lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 320 320">
                    <path
                      d="M50 50 L100 50 L100 100 L150 100 L150 150 L200 150 L200 200 L270 200"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill="none"
                      className="text-blue-400"
                    >
                      <animate
                        attributeName="stroke-dasharray"
                        values="0 300;150 150;300 0"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </path>
                    <path
                      d="M270 120 L220 120 L220 170 L170 170 L170 220 L120 220 L120 270 L50 270"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill="none"
                      className="text-purple-400"
                    >
                      <animate
                        attributeName="stroke-dasharray"
                        values="300 0;150 150;0 300"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </path>
                  </svg>

                  {/* Central tech icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg animate-pulse">
                      <Code className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
              </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Technologies & Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Frontend Technologies</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {skills.frontend.map((skill) => (
                  <Badge key={skill} variant="secondary" className="mb-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="text-center">
              <div className="bg-green-100 dark:bg-green-900/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Backend Technologies</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {skills.backend.map((skill) => (
                  <Badge key={skill} variant="secondary" className="mb-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Tools & Platforms</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {skills.tools.map((skill) => (
                  <Badge key={skill} variant="secondary" className="mb-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development
          </p>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
                  <img
                    src={
                      project.image || "/placeholder.svg?height=240&width=400&query=modern web application interface"
                    }
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl text-slate-900 dark:text-white">{project.title}</CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {(project.isPrivate || project.requiresAuth) && (
                    <div className="mb-3 p-2 bg-amber-50 dark:bg-amber-900/20 rounded-md border border-amber-200 dark:border-amber-800">
                      <p className="text-xs text-amber-700 dark:text-amber-300">
                        {project.isPrivate && "Source code is private"}
                        {project.isPrivate && project.requiresAuth && " • "}
                        {project.requiresAuth && "Demo available upon request"}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                      </a>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 opacity-50 cursor-not-allowed bg-transparent"
                        disabled
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Private
                      </Button>
                    )}

                    {project.live ? (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button size="sm" className="w-full">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          {project.requiresAuth ? "Request Demo" : "Live Demo"}
                        </Button>
                      </a>
                    ) : (
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() =>
                          (window.location.href =
                            "mailto:omoyele.samuel@email.com?subject=Demo Request&body=Hi, I would like to request a demo for " +
                            project.title)
                        }
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Request Demo
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={"https://github.com/flexy777?tab=repositories"} target="_blank">
            <Button variant="outline" size="lg">
              <Github className="w-4 h-4 mr-2" />
              View All Projects on GitHub
            </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Education & Certificates Section */}
      <section id="education" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Education & Certifications
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Education</h3>
              {education.map((edu, index) => (
                <Card key={index} className="mb-4">
                  <CardHeader>
                    <CardTitle className="text-lg">{edu.degree}</CardTitle>
                    <CardDescription>
                      {edu.institution} • {edu.year}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certificates */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
                <Award className="w-6 h-6 mr-2" />
                Certifications
              </h3>
              <div className="space-y-4">
                {certificates.map((cert, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{cert.name}</CardTitle>
                      <CardDescription>
                        {cert.issuer} • {cert.year}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Credential ID: {cert.credentialId}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">Let's Work Together</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects. Whether you have a question or just want
            to say hi, feel free to reach out!
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
            <Link href={"mailto:samuelomoyele777@gmail.com"}>
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white">
              <Mail className="w-4 h-4 mr-2" />
              samuelomoyele777@gmail.com
            </Button>
            </Link>

            <Button size="lg" variant="outline" className="border-slate-300 hover:bg-slate-50 bg-transparent">
              <Phone className="w-4 h-4 mr-2" />
              +(234)8169798209
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/flexy777"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-8 h-8" />
            </a>
            <a
              href="https://www.linkedin.com/in/omoyele-samuel-770244199/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Linkedin className="w-8 h-8" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="container mx-auto text-center">
          <p className="text-slate-400">© 2025 Omoyele Samuel</p>
        </div>
      </footer>
    </div>
  )
}
