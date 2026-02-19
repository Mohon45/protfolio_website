import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
    {
        category: "Frontend",
        items: [
            { name: "React.js", level: 95 },
            { name: "Next.js", level: 92 },
            { name: "TypeScript", level: 90 },
            { name: "Tailwind CSS", level: 95 },
            { name: "Bootstrap", level: 88 },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js", level: 92 },
            { name: "Express.js", level: 90 },
            { name: "PostgreSQL", level: 88 },
            { name: "MongoDB", level: 90 },
            { name: "Prisma", level: 85 },
        ],
    },
    {
        category: "DevOps & Cloud",
        items: [
            { name: "Git & GitHub", level: 95 },
            { name: "AWS", level: 80 },
            { name: "Google Cloud Platform", level: 78 },
            { name: "Digital Ocean", level: 82 },
            { name: "Docker", level: 75 },
        ],
    },
];

const technologies = [
    {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
    {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
    {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    {
        name: "Prisma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    },
    {
        name: "Tailwind",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    },
    {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
    },
    {
        name: "GCP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    },
    {
        name: "DigitalOcean",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg",
    },
    {
        name: "NPM",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
    },
    {
        name: "Go",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg",
    },
    {
        name: "Ubuntu",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-original.svg",
    },
    {
        name: "Sass",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
    },
    {
        name: "Swagger",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg",
    },
    {
        name: "Redux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
    },
    {
        name: "DevOps",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg",
    },
    {
        name: "Redis",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    },
    {
        name: "Nginx",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
    },
    {
        name: "Terminal",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
    },
    {
        name: "Cloudflare",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
    },
];

interface SkillBarProps {
    name: string;
    level: number;
    delay: number;
    isInView: boolean;
}

const SkillBar = ({ name, level, delay, isInView }: SkillBarProps) => (
    <div className="mb-4">
        <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-sm text-primary font-mono">{level}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: `${level}%` } : {}}
                transition={{ duration: 1, delay, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            />
        </div>
    </div>
);

const ExpertiseSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="expertise" className="section-padding relative">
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
                            &lt;Expertise /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            Skills & Technologies
                        </motion.h2>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        {skills.map((category, catIndex) => (
                            <motion.div
                                key={category.category}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.4 + catIndex * 0.1 }}
                                className="glass-card rounded-2xl p-6 hover-glow"
                            >
                                <h3 className="text-xl font-bold mb-6 text-gradient">
                                    {category.category}
                                </h3>
                                {category.items.map((skill, skillIndex) => (
                                    <SkillBar
                                        key={skill.name}
                                        name={skill.name}
                                        level={skill.level}
                                        delay={
                                            0.5 +
                                            catIndex * 0.1 +
                                            skillIndex * 0.1
                                        }
                                        isInView={isInView}
                                    />
                                ))}
                            </motion.div>
                        ))}
                    </div>

                    {/* Technology Icons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        {technologies.map((tech, index) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={
                                    isInView ? { opacity: 1, scale: 1 } : {}
                                }
                                transition={{ delay: 0.9 + index * 0.03 }}
                                whileHover={{
                                    scale: 1.15,
                                    y: -5,
                                    boxShadow:
                                        "0 0 40px hsl(174 100% 50% / 0.5), 0 0 60px hsl(174 100% 50% / 0.2)",
                                }}
                                style={{
                                    borderColor: "hsl(174 100% 50% / 0.4)",
                                }}
                                className="p-3 glass-card rounded-xl border transition-all cursor-default group"
                                title={tech.name}
                            >
                                <img
                                    src={tech.icon}
                                    alt={tech.name}
                                    className="w-10 h-10 object-contain drop-shadow-[0_0_8px_hsl(var(--primary))]"
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ExpertiseSection;
