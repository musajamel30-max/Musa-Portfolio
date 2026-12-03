import "./App.css";
import {
  Globe as Github,
  Mail,
  Share2 as Linkedin,
  ArrowUpRight,
  Code2,
  Menu,
} from "lucide-react";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Musa<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <div className="status">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="greeting">HELLO, I'M</p>

          <h1>
            Musa H/Jamel<span>.</span>
          </h1>

          <h2>
            Software Developer
          </h2>

          <p className="hero-description">
            I am a fourth-year Software Engineering student
            passionate about building modern, responsive,
            and user-friendly software solutions.
            I enjoy solving problems and turning ideas
            into practical digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/jamelmusa093-beep"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="mailto:musajamel30@gmail.com"
              aria-label="Email"
            >
              <Mail />
            </a>

            <a
              href="#contact"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="code-header">
              <span></span>
              <span></span>
              <span></span>
              <p>developer.js</p>
            </div>

            <div className="code-content">
              <p><span className="purple">const</span> developer = {"{"}</p>
              <p className="indent">
                name: <span className="green">"Musa H/Jamel"</span>,
              </p>
              <p className="indent">
                role: <span className="green">"Software Developer"</span>,
              </p>
              <p className="indent">
                education: <span className="green">"Software Engineering"</span>,
              </p>
              <p className="indent">
                year: <span className="orange">4</span>,
              </p>
              <p className="indent">
                passion: <span className="green">"Building solutions"</span>
              </p>
              <p>{"};"}</p>
              <br />
              <p>
                <span className="purple">console</span>.log(
              </p>
              <p className="indent">
                <span className="green">"Hello, World!"</span>
              </p>
              <p>);</p>
            </div>
          </div>

          <div className="floating-icon icon-one">
            <Code2 size={25} />
          </div>

          <div className="floating-icon icon-two">
            {"</>"}
          </div>
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="section" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>
        <p>
          I am Musa H/Jamel, a fourth-year Software Engineering
          student interested in software development, web
          technologies, and problem solving. My goal is to
          develop reliable and useful digital solutions while
          continuously improving my technical skills.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="section" id="skills">
        <p className="section-label">MY EXPERTISE</p>
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "C++",
            "Python",
            "Java",
            "PHP",
            "SQL",
          ].map((skill) => (
            <div className="skill-card" key={skill}>
              <Code2 size={20} />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section" id="projects">
        <p className="section-label">WHAT I'VE BUILT</p>
        <h2>My Projects</h2>

        <p>
          I am preparing my project collection. Visit my
          GitHub profile to explore my available work.
        </p>

        <a
          className="primary-button github-button"
          href="https://github.com/jamelmusa093-beep"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} />
          Explore GitHub
        </a>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact">
        <p className="section-label">GET IN TOUCH</p>
        <h2>Let's Connect</h2>

        <p>
          Have a project idea or an opportunity?
          Feel free to contact me.
        </p>

        <a
          className="primary-button"
          href="mailto:musajamel30@gmail.com"
        >
          <Mail size={18} />
          Send Me an Email
        </a>

        <p className="email">
          musajamel30@gmail.com
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Musa H/Jamel. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;
