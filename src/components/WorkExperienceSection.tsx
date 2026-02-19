import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const experiences = [
    {
        company: "Mangrove Software and IT",
        position: "Project Co-Ordinator & Software Developer",
        period: "Nov 2023 - Present",
        location: "Remote, USA",
        description:
            "Coordinating multiple software projects, developing full-stack applications, and ensuring timely delivery of high-quality solutions.",
        current: true,
    },
    {
        company: "Machine Mind",
        position: "Team Lead & Backend Developer",
        period: "Oct 2025 - Present",
        location: "Remote, Pakistan",
        description:
            "Leading backend development team, architecting scalable solutions, and implementing best practices for code quality and team collaboration.",
        current: false,
    },

    {
        company: "Taino System Inc",
        position: "Full Stack Software Developer",
        period: "Jan 2024 - Aug 2024",
        location: "Remote, Canada",
        description:
            "Developed and maintained full-stack web applications using modern technologies, collaborated with cross-functional teams.",
        current: false,
    },
    {
        company: "Programming Hero",
        position: "Web Developer",
        period: "Dec 2023 - Jun 2024",
        location: "Remote, Bangladesh",
        description:
            "Built responsive web applications, contributed to educational content, and mentored junior developers.",
        current: false,
    },
];

const WorkExperienceSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className="section-padding relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-mono text-primary text-sm"
                        >
                            &lt;Experience /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            Work Experience
                        </motion.h2>
                    </div>

                    {/* Timeline */}
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.company}
                                initial={{
                                    opacity: 0,
                                    x: index % 2 === 0 ? -50 : 50,
                                }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{
                                    delay: 0.4 + index * 0.15,
                                    duration: 0.5,
                                }}
                                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                            >
                                {/* Timeline dot */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={isInView ? { scale: 1 } : {}}
                                    transition={{ delay: 0.5 + index * 0.15 }}
                                    className={`absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-background ${
                                        exp.current
                                            ? "bg-primary glow-primary"
                                            : "bg-accent"
                                    }`}
                                />

                                {/* Content card */}
                                <div
                                    className={`ml-8 md:ml-0 md:w-1/2 ${
                                        index % 2 === 0
                                            ? "md:pr-12"
                                            : "md:pl-12"
                                    }`}
                                >
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="glass-card rounded-2xl p-6 pt-10 hover-glow relative overflow-hidden"
                                    >
                                        {exp.current && (
                                            <span className="absolute flex items-center top-1 right-4 px-2 py-1 text-xs font-mono bg-primary/20 text-primary rounded-full border border-primary/40">
                                                <div className="relative mr-2">
                                                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                                                    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75" />
                                                </div>
                                                Current
                                            </span>
                                        )}

                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-2 rounded-lg bg-primary/10">
                                                <Briefcase className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold">
                                                    {exp.position}
                                                </h3>
                                                <p className="text-primary font-medium">
                                                    {exp.company}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" />
                                                {exp.period}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                {exp.location}
                                            </span>
                                        </div>

                                        <p className="text-muted-foreground text-sm">
                                            {exp.description}
                                        </p>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WorkExperienceSection;
