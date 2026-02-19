import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Coffee, Lightbulb, Rocket } from "lucide-react";

const stats = [
    { label: "Years Experience", value: "5+", icon: Rocket },
    { label: "Projects Completed", value: "50+", icon: Code },
    { label: "Happy Clients", value: "30+", icon: Coffee },
    { label: "Lines of Code", value: "100K+", icon: Lightbulb },
];

const AboutSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="section-padding relative">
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
                            &lt;About Me /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            Get To Know Me
                        </motion.h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image/Code Block Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="relative"
                        >
                            <div className="glass-card rounded-2xl p-6 glow-primary">
                                <div className="font-mono text-sm">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                        <span className="text-muted-foreground ml-2">
                                            developer.tsx
                                        </span>
                                    </div>
                                    <pre className="text-xs md:text-sm leading-relaxed">
                                        <code>
                                            <span className="text-accent">
                                                const
                                            </span>{" "}
                                            <span className="text-primary">
                                                developer
                                            </span>{" "}
                                            = {"{"}
                                            {"\n"}{" "}
                                            <span className="text-muted-foreground">
                                                name:
                                            </span>{" "}
                                            <span className="text-green-400">
                                                "Md. Mohon"
                                            </span>
                                            ,{"\n"}{" "}
                                            <span className="text-muted-foreground">
                                                role:
                                            </span>{" "}
                                            <span className="text-green-400">
                                                "Full Stack Developer"
                                            </span>
                                            ,{"\n"}{" "}
                                            <span className="text-muted-foreground">
                                                location:
                                            </span>{" "}
                                            <span className="text-green-400">
                                                "Rajshahi, Bangladesh"
                                            </span>
                                            ,{"\n"}{" "}
                                            <span className="text-muted-foreground">
                                                skills:
                                            </span>{" "}
                                            [{"\n"}{" "}
                                            <span className="text-green-400">
                                                "JavaScript"
                                            </span>
                                            ,{" "}
                                            <span className="text-green-400">
                                                "TypeScript"
                                            </span>
                                            {/* ,{" "}
                                            <span className="text-green-400">
                                                "React.JS"
                                            </span>
                                            ,{" "}
                                            <span className="text-green-400">
                                                "Next.JS"
                                            </span> */}
                                            ,{"\n"}{" "}
                                            <span className="text-green-400">
                                                "Node.JS"
                                            </span>
                                            ,{" "}
                                            <span className="text-green-400">
                                                "Express.JS"
                                            </span>
                                            {/* ,{" "}
                                            <span className="text-green-400">
                                                "MongoDB"
                                            </span>
                                            ,{" "}
                                            <span className="text-green-400">
                                                "PostgreSQL"
                                            </span> */}
                                            {"\n"} ],
                                            {"\n"}{" "}
                                            <span className="text-muted-foreground">
                                                passion:
                                            </span>{" "}
                                            <span className="text-green-400">
                                                "Building cool stuff"
                                            </span>
                                            {"\n"}
                                            {"}"};
                                        </code>
                                    </pre>
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -z-10 -top-4 -right-4 w-full h-full border border-primary/20 rounded-2xl" />
                        </motion.div>

                        {/* Content Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.5, duration: 0.6 }}
                        >
                            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                I'm a passionate full-stack developer with a
                                love for creating beautiful, functional, and
                                user-friendly applications. With over 5 years of
                                experience in web development, I've worked on
                                projects ranging from small business websites to
                                complex enterprise applications.
                            </p>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                When I'm not coding, you can find me exploring
                                new technologies, contributing to open-source
                                projects, or sharing knowledge with the
                                developer community. I believe in writing clean,
                                maintainable code and continuously learning new
                                skills.
                            </p>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={
                                            isInView ? { opacity: 1, y: 0 } : {}
                                        }
                                        transition={{
                                            delay: 0.6 + index * 0.1,
                                        }}
                                        className="glass-card rounded-xl p-4 text-center hover-glow group cursor-default"
                                    >
                                        <stat.icon className="w-6 h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                                        <div className="text-2xl md:text-3xl font-bold text-gradient">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
