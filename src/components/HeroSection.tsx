import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center section-padding pt-32"
        >
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                    {/* Left Side - Text Content */}
                    <div className="text-center lg:text-left order-2 lg:order-1">
                        {/* Greeting */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-4"
                        >
                            <span className="font-mono text-primary text-sm md:text-base">
                                &lt;Hello World /&gt;
                            </span>
                        </motion.div>

                        {/* Name */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                        >
                            I'm <span className="text-gradient">Md. Mohon</span>
                        </motion.h1>

                        {/* Typing Animation */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 h-12"
                        >
                            <TypeAnimation
                                sequence={[
                                    "Full Stack Developer",
                                    2000,
                                    "Backend Specialist",
                                    2000,
                                    "Team Lead",
                                    2000,
                                    "Problem Solver",
                                    2000,
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                                className="font-mono"
                            />
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-muted-foreground text-base md:text-lg max-w-xl mb-10"
                        >
                            Passionate about creating beautiful, functional, and
                            user-friendly applications. Turning complex problems
                            into elegant solutions with clean code.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-12"
                        >
                            <Button
                                variant="hero"
                                size="lg"
                                onClick={() =>
                                    document
                                        .querySelector("#projects")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                            >
                                View My Work
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() =>
                                    document
                                        .querySelector("#contact")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                                className="border-primary/50 hover:bg-primary/10"
                            >
                                Get In Touch
                            </Button>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="flex items-center justify-center lg:justify-start gap-6"
                        >
                            {[
                                {
                                    icon: Github,
                                    href: "https://github.com/Mohon45",
                                    label: "GitHub",
                                },
                                {
                                    icon: Linkedin,
                                    href: "https://www.linkedin.com/in/md-mohon-145a87216/?locale=en_US",
                                    label: "LinkedIn",
                                },
                                {
                                    icon: Mail,
                                    href: "#contact",
                                    label: "Email",
                                },
                            ].map(({ icon: Icon, href, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target={
                                        label === "Email" ? "_self" : "_blank"
                                    }
                                    whileHover={{ scale: 1.2, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-3 rounded-full glass-card hover-glow text-muted-foreground hover:text-primary transition-colors"
                                    aria-label={label}
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Side - Animated Photo */}
                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            {/* Animated background circles */}
                            <motion.div
                                animate={{
                                    rotate: 360,
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    rotate: {
                                        duration: 20,
                                        repeat: Infinity,
                                        ease: "linear",
                                    },
                                    scale: {
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    },
                                }}
                                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-accent/30 blur-xl"
                            />

                            <motion.div
                                animate={{
                                    rotate: -360,
                                }}
                                transition={{
                                    duration: 25,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/40"
                            />

                            <motion.div
                                animate={{
                                    rotate: 360,
                                }}
                                transition={{
                                    duration: 30,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute -inset-8 rounded-full border border-accent/20"
                            />

                            {/* Main photo container */}
                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl"
                                style={{
                                    boxShadow:
                                        "0 0 60px hsl(var(--primary) / 0.4), 0 0 100px hsl(var(--accent) / 0.2)",
                                }}
                            >
                                {/* Placeholder - Replace with your photo */}
                                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                                    <img
                                        src="https://res.cloudinary.com/mohondev45/image/upload/v1767976539/me_mn8ysy.png"
                                        alt=""
                                    />
                                    {/* <span className="text-6xl font-bold text-gradient">
                                        YN
                                    </span> */}
                                </div>
                                {/* When you have a photo, replace the div above with:
                <img 
                  src="/your-photo.png" 
                  alt="Your Name" 
                  className="w-full h-full object-cover"
                />
                */}
                            </motion.div>

                            {/* Floating tech badges */}
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                    x: [0, 5, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 0.5,
                                }}
                                className="absolute -top-4 -right-4 p-3 glass-card rounded-xl"
                            >
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                                    alt="React"
                                    className="w-8 h-8"
                                />
                            </motion.div>

                            <motion.div
                                animate={{
                                    y: [0, 10, 0],
                                    x: [0, -5, 0],
                                }}
                                transition={{
                                    duration: 3.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 1,
                                }}
                                className="absolute -bottom-4 -left-4 p-3 glass-card rounded-xl"
                            >
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                                    alt="Node.js"
                                    className="w-8 h-8"
                                />
                            </motion.div>

                            <motion.div
                                animate={{
                                    y: [0, -8, 0],
                                    x: [0, -8, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 1.5,
                                }}
                                className="absolute top-1/2 -left-8 p-3 glass-card rounded-xl"
                            >
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
                                    alt="TypeScript"
                                    className="w-8 h-8"
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-muted-foreground"
                    >
                        <ArrowDown className="w-6 h-6" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
