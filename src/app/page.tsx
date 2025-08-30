import Image from "next/image";
import { Github, Linkedin, Twitter, Mail, ExternalLink, Code, Server, BrainCircuit, Copy } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ResumeForm } from "@/components/resume-form";

const user = {
  name: "Xinizen",
  bio: "A passionate full-stack developer with a love for creating beautiful, functional, and user-centric web applications. I thrive on solving complex problems and learning new technologies.",
  email: "hello@xinizen.dev",
  socials: [
    { name: "GitHub", url: "#", icon: Github },
    { name: "LinkedIn", url: "#", icon: Linkedin },
    { name: "Twitter", url: "#", icon: Twitter },
  ],
};

const skills = [
  { name: "TypeScript", icon: Code },
  { name: "React", icon: Code },
  { name: "Next.js", icon: Code },
  { name: "Node.js", icon: Code },
  { name: "Tailwind CSS", icon: Code },
  { name: "Prisma", icon: Server },
  { name: "PostgreSQL", icon: Server },
  { name: "Git", icon: Code },
];

const projects = [
  {
    title: "Project Alpha",
    description: "A modern e-commerce platform with a focus on user experience, performance, and scalability. Built with Next.js, TypeScript, and Stripe for payments.",
    tags: ["Next.js", "Stripe", "Prisma", "E-commerce"],
    imageUrl: "https://picsum.photos/600/400",
    imageHint: "abstract ecommerce",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Beta",
    description: "A collaborative task management tool designed for small teams to organize, assign, and track their work seamlessly. Features real-time updates.",
    tags: ["React", "Node.js", "WebSockets", "Productivity"],
    imageUrl: "https://picsum.photos/600/400",
    imageHint: "abstract teamwork",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Gamma",
    description: "A personal blog and portfolio site built with a headless CMS for easy content management and a fast, static front-end for optimal performance.",
    tags: ["Gatsby", "Headless CMS", "GraphQL", "Portfolio"],
    imageUrl: "https://picsum.photos/600/400",
    imageHint: "abstract blog",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="text-xl font-bold tracking-tight">Xinizen's Zone</a>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <a href="#skills" className="transition-colors hover:text-primary">Skills</a>
            <a href="#projects" className="transition-colors hover:text-primary">Projects</a>
            <a href="#resume-tool" className="transition-colors hover:text-primary">AI Resume Tool</a>
            <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
          </nav>
          <div className="flex items-center space-x-4">
            {user.socials.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                <social.icon className="h-5 w-5" />
                <span className="sr-only">{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section id="profile" className="py-20 sm:py-32">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-8 text-center">
              <Avatar className="h-32 w-32">
                <Image src="https://picsum.photos/200" alt={user.name} width={128} height={128} data-ai-hint="profile picture" />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-headline">
                  {user.name}
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">{user.bio}</p>
              </div>
              <Button asChild size="lg">
                <a href={`mailto:${user.email}`}>
                  <Mail className="mr-2 h-5 w-5" /> Get in Touch
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 sm:py-24 bg-secondary">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">My Skills</h2>
              <p className="mt-4 text-lg text-muted-foreground">Technologies and tools I use to build things.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
              {skills.map((skill) => (
                <Card key={skill.name} className="flex flex-col items-center justify-center p-6 text-center transition-transform hover:scale-105 hover:shadow-lg">
                  <skill.icon className="h-10 w-10 mb-4 text-primary" />
                  <p className="font-semibold">{skill.name}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 sm:py-24">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Projects Gallery</h2>
              <p className="mt-4 text-lg text-muted-foreground">A selection of my work.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-1">
              {projects.map((project) => (
                <Card key={project.title} className="overflow-hidden transition-shadow hover:shadow-xl">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                       <Image
                        src={project.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="h-full w-full object-cover"
                        data-ai-hint={project.imageHint}
                      />
                    </div>
                    <div className="md:w-2/3">
                       <CardHeader>
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="mb-4">{project.description}</CardDescription>
                         <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="gap-4">
                        <Button asChild variant="outline">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                          </a>
                        </Button>
                        <Button asChild variant="ghost">
                           <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" /> Source Code
                          </a>
                        </Button>
                      </CardFooter>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="resume-tool" className="py-20 sm:py-24 bg-secondary">
          <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <BrainCircuit className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl font-headline">AI Resume Tailor</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Paste a job description below, and my AI assistant will tailor my resume to highlight the most relevant skills and experiences for the role.
              </p>
            </div>
            <div className="mt-12">
              <ResumeForm />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t">
        <div className="container mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
             <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold">Get in Touch</h3>
              <a href={`mailto:${user.email}`} className="text-muted-foreground transition-colors hover:text-primary">
                {user.email}
              </a>
            </div>
            <div className="flex items-center space-x-4">
              {user.socials.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                  <social.icon className="h-6 w-6" />
                  <span className="sr-only">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {user.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
