
const contactLinks = [
    {
        label: "Email",
        value: "Get in touch",
        href: "mailto:YOUR_EMAIL@gmail.com"
    },
    {
        label: "LinkedIn",
        value: "Connect professionally",
        href: "https://www.linkedin.com/in/YOUR_USERNAME/"
    },
    {
        label: "GitHub",
        value: "Explore my code",
        href: "https://github.com/YOUR_USERNAME"
    }
];

export default function Contact() {
    return (
        <section id="contact" className="contact">

            <div className="section-heading">
                <p className="greeting">LET'S CONNECT</p>
                <h2>Have a project in mind?</h2>
                <p>
                    I'm always interested in discussing cloud,
                    infrastructure, automation and engineering.
                </p>
            </div>

            <div className="contact-content">
                <div className="contact-message">
                    <h3>Let's build something meaningful.</h3>
                    <p>
                        Whether it's an opportunity, a collaboration
                        or simply a technical discussion, feel free
                        to reach out.
                    </p>
                </div>

                <div className="contact-links">
                    {contactLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.label === "Email" ? undefined : "_blank"}
                            rel="noreferrer"
                            className="contact-link"
                        >
                            <div>
                                <span>{link.label}</span>
                                <p>{link.value}</p>
                            </div>
                            <span className="contact-arrow">↗</span>
                        </a>
                    ))}
                </div>
            </div>

        </section>
    );
}
