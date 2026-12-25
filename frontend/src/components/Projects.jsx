
const projects = [
    {
        number: "01",
        title: "AWS EKS Platform Engineering",
        description:
            "Kubernetes-based infrastructure for scalable application workloads, including cluster management, upgrades and ingress migration.",
        technologies: ["AWS", "EKS", "Kubernetes", "Traefik", "Docker"],
        github: "",
        demo: ""
    },
    {
        number: "02",
        title: "Centralized Cloud Monitoring",
        description:
            "Designed centralized monitoring using Grafana and Prometheus Remote Write to observe infrastructure across AWS accounts.",
        technologies: ["AWS", "Grafana", "Prometheus", "EC2", "Monitoring"],
        github: "",
        demo: ""
    },
    {
        number: "03",
        title: "AWS Infrastructure Migration",
        description:
            "Worked on migrating traditional application infrastructure to AWS with automated deployments and configuration management.",
        technologies: ["AWS", "Jenkins", "Ansible", "Tomcat", "DevOps"],
        github: "",
        demo: ""
    }
];

export default function Projects() {
    return (
        <section id="projects" className="projects">

            <div className="section-heading">
                <p className="greeting">WHAT I'VE BUILT</p>

                <h2>Featured Projects</h2>

                <p>
                    Exploring cloud infrastructure, automation
                    and scalable engineering solutions.
                </p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.number}>

                        <div className="project-number">
                            PROJECT / {project.number}
                        </div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-tech">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="project-links">
                            {project.github && (
                                <a href={project.github}
                                    target="_blank"
                                    rel="noreferrer">
                                    GitHub ↗
                                </a>
                            )}

                            {project.demo && (
                                <a href={project.demo}
                                    target="_blank"
                                    rel="noreferrer">
                                    Live Demo ↗
                                </a>
                            )}

                            {!project.github && !project.demo && (
                                <span>Details coming soon</span>
                            )}
                        </div>

                    </article>
                ))}
            </div>

        </section>
    );
}
