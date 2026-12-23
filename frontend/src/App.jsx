import "./App.css";
import myPhoto from "./components/me.jpg";

const experience = [
  {
    role: "Senior Cloud DevOps Engineer",
    company: "Comcast India Engineering Center",
    period: "Mar 2025 -- Present",
    summary: "Managed Eks clusters for broadcasting systems. Build Lambda and SSM Automations for cost optimization and other use cases. Implemented Traefik Ingress as part of the Ingress-NGINX EOL. Build DR solutions. Provided L3 production support.",
  },
  {
    role: "Senior Cloud Engineer",
    company: "LTIMindtree",
    period: "Oct 2024 -- Mar 2025",
    summary: "Built and migrated a content deployment platform using Drupal and Jenkins.  Designed and configured AWS EKS environment as a POC for migrating existing Tomcat applications. Provided L2 production support and on-call assistance.",
  },
  {
    role: "Cloud Engineer",
    company: "LTIMindtree",
    period: "Aug 2021 -- Oct 2024",
    summary: " Migrated various on-premises application stacks to AWS cloud infrastructure. Developed and maintained Jenkins and GitHub Actions pipelines for application deployments using Ansible, Terraform. ",
  },
];

const posts = [
  {
    id: 1,
    title: "Why I started this blog",
    date: "Dec 2026",
    excerpt: "Notes on learning React, Vite, and FastAPI from scratch. Along with implementing CICD and other technologies I have learned across my working experience  and be a central place to also link my other projects which I will be working on.",
  },
];

export default function App() {
  return (
    <main className="page">
      <header className="intro">
        <img src={myPhoto} alt="Portrait of me" className="avatar" />
        <div>
          <h1>Arul Manoharan</h1>
          <p>
            DevOps / Cloud Engineer with 5+ years of experience managing AWS cloud infrastructure, building CI/CD pipelines, automating deployments, and supporting production environments. Hands-on experience with AWS, Kubernetes, Docker, Terraform, CICD, Linux administration, and infrastructure automation. Experienced in monitoring system performance, troubleshooting production incidents, implementing disasterrecovery infrastructure, and improving deployment reliability. Strong background in Python and Bash scripting, with experience supporting distributed cloud environments and collaborating with engineering teams.
          </p>
        </div>
      </header>

      <section>
        <h2>Work Experience</h2>
        {experience.map((item) => (
          <article key={item.company} className="card">
            <h3>
              {item.role} — {item.company}
            </h3>
            <small>{item.period}</small>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>

      <section>
        <h2>Blog</h2>
        {posts.map((post) => (
          <article key={post.id} className="card">
            <h3>{post.title}</h3>
            <small>{post.date}</small>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </section>
    </main>
  );
}