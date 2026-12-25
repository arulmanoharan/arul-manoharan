
const toolkit = [
    {
        category: "Cloud",
        skills: ["AWS", "GCP"]
    },
    {
        category: "Infrastructure",
        skills: ["Terraform"]
    },
    {
        category: "Containers",
        skills: ["Docker", "Kubernetes"]
    },
    {
        category: "Programming",
        skills: ["Python", "Bash"]
    },
    {
        category: "DevOps",
        skills: ["Git", "GitHub Actions", "Jenkins"]
    }
];

export default function Toolkit() {
    return (
        <section id="toolkit" className="toolkit">

            <div className="section-heading">
                <p className="greeting">WHAT I WORK WITH</p>
                <h2>My Toolkit</h2>
                <p>
                    Technologies and tools I use to build,
                    automate and solve problems.
                </p>
            </div>

            <div className="toolkit-grid">

                {toolkit.map((group) => (
                    <div className="toolkit-card" key={group.category}>

                        <h3>{group.category}</h3>

                        <div className="skill-list">
                            {group.skills.map((skill) => (
                                <span className="skill" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}
