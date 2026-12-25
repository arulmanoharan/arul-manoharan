
import ExperienceCard from "./ExperienceCard.jsx";

const experiences = [
    {
        company: "Comcast",
        role: "Cloud & Platform Engineering",
        description:
            "Working on cloud infrastructure and Kubernetes-based video processing platforms.",
        responsibilities: [
            "Managed EKS infrastructure for video processing platforms.",
            "Worked on Kubernetes upgrades and cluster migrations.",
            "Migrated Ingress-NGINX to Traefik.",
            "Implemented centralized Grafana monitoring with cross-account Prometheus Remote Write.",
            "Worked on disaster recovery infrastructure using EKS, FSx, RDS and S3."
        ]
    },
    {
        company: "LTIMindtree",
        role: "Cloud & DevOps Engineering",
        description:
            "Worked on migrating traditional application infrastructure to AWS.",
        responsibilities: [
            "Migrated on-premises Tomcat, JBoss and PHP applications to AWS.",
            "Automated deployments using Jenkins.",
            "Worked with Ansible Tower for configuration management and automation."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="experience">

            <div className="section-heading">
                <p className="greeting">MY JOURNEY</p>

                <h2>Work Experience</h2>

                <p>
                    My professional journey in cloud,
                    infrastructure and automation.
                </p>
            </div>

            <div className="experience-list">
                {experiences.map((experience) => (
                    <ExperienceCard
                        key={experience.company}
                        {...experience}
                    />
                ))}
            </div>

        </section>
    );
}
