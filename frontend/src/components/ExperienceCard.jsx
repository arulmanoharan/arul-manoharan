
export default function ExperienceCard({
    company,
    role,
    description,
    responsibilities
}) {
    return (
        <article className="experience-card">

            <div className="experience-card-header">
                <div>
                    <h3>{company}</h3>
                    <h4>{role}</h4>
                </div>
            </div>

            <p className="experience-description">
                {description}
            </p>

            <ul className="responsibility-list">
                {responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

        </article>
    );
}
