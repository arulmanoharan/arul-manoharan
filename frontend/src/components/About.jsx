import me from "./me.jpg";

export default function About() {
    return (
        <section id="about" className="about">
            <div className="about-content">
                <p className="greeting">HELLO, I'M</p>

                <h1>Arul Manoharan</h1>

                <h2>Cloud Engineer & Technology Enthusiast</h2>

                <p className="about-description">
                    I enjoy building things, exploring cloud technologies,
                    automating infrastructure and learning how technology
                    can solve real-world problems.
                </p>
            </div>

            <div className="about-image">
                <img src={me} alt="Arul Manoharan" />
            </div>
        </section>
    );
}
