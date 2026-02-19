import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Platform",
        description:
            "A full-stack e-commerce solution with payment integration using Stripe, inventory management, admin dashboard, and real-time order tracking.",
        tech: [
            "TypeScript",
            "Next.js",
            "Node.js",
            "MongoDB",
            "Stripe",
            "Tailwind CSS",
        ],
        github: "#",
        live: "#",
        featured: true,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=60",
    },
    {
        title: "Project Management System",
        description:
            "Collaborative project management tool with real-time updates, drag-and-drop Kanban boards, team collaboration, and analytics dashboard.",
        tech: ["React", "Javascript", "PostgreSQL", "Prisma", "Socket.io"],
        github: "#",
        live: "#",
        featured: true,
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop&q=60",
    },
    {
        title: "Real-time Chat Application",
        description:
            "Feature-rich chat application with real-time messaging, file sharing, video calls, group chats, and end-to-end encryption.",
        tech: [
            "TypeScript",
            "React",
            "Node.js",
            "Socket.io",
            "VideoSDK",
            "MongoDB",
        ],
        github: "#",
        live: "#",
        featured: true,
        image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&auto=format&fit=crop&q=60",
    },
    {
        title: "School Management Software",
        description:
            "Enterprise-grade ERP for educational institutions featuring student enrollment, automated grading, attendance tracking, and parent-teacher communication portals.",
        tech: [
            "Javascript",
            "React",
            "PostgreSQL",
            "Prisma",
            "Google Cloud Run",
            "Google Cloud Storage",
            "Vision API",
        ],
        github: "#",
        live: "#",
        featured: true,
        image: "https://res.cloudinary.com/mohondev45/image/upload/v1767979431/Screenshot_2026-01-09_at_9.21.15_AM_jxysxj.png",
    },
    {
        title: "Real-time Sports Management Software",
        description:
            "A high-performance platform for league organizers featuring live score updates, automated tournament brackets, team statistics, and player performance tracking.",
        tech: [
            "TypeScript",
            "React",
            "Node.js",
            "Express",
            "Socket.io",
            "MongoDB",
        ],
        github: "#",
        live: "#",
        featured: false,
        image: "https://res.cloudinary.com/mohondev45/image/upload/v1767979769/Screenshot_2026-01-09_at_9.29.13_AM_k0ywwk.png",
    },
    {
        title: "Veterinary App & CRM",
        description:
            "Comprehensive clinic management solution including pet health records, automated appointment scheduling, billing integration, and tele-health consultation features.",
        tech: ["React Native", "Node.js", "PostgreSQL", "Tailwind CSS"],
        github: "#",
        live: "#",
        featured: false,
        image: "https://res.cloudinary.com/mohondev45/image/upload/v1767979932/Screenshot_2026-01-09_at_9.31.56_AM_wpm0ao.png",
    },
];

interface ProjectCardProps {
    project: (typeof projects)[0];
    index: number;
    isInView: boolean;
}

const ProjectCard = ({ project, index, isInView }: ProjectCardProps) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
        whileHover={{ y: -10 }}
        className="glass-card rounded-2xl overflow-hidden hover-glow group"
    >
        {/* Project Image */}
        <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
            ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Folder className="w-16 h-16 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

            {/* Overlay links */}
            <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.1 }}
                    className="p-3 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                >
                    <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                    href={project.live}
                    whileHover={{ scale: 1.1 }}
                    className="p-3 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                >
                    <ExternalLink className="w-5 h-5" />
                </motion.a>
            </div>
        </div>

        {/* Content */}
        <div className="p-6">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
            </div>

            <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary rounded"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

const ProjectsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="projects" className="section-padding relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto"
                >
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-mono text-primary text-sm"
                        >
                            &lt;Projects /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            Featured Work
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.4 }}
                            className="text-muted-foreground mt-4 max-w-2xl mx-auto"
                        >
                            A selection of projects I've worked on, showcasing
                            my skills in full-stack development, from web
                            applications to scalable backend systems.
                        </motion.p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                                index={index}
                                isInView={isInView}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;
