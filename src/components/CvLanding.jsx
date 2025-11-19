import React from "react";

function CvLanding() {
  return (
    <div className="cv-page">
      {/* HERO */}
      <header className="hero">
        <div className="hero-content">
          {/* PROFILE IMAGE */}
          <div className="profile-wrapper">
            <img
              src="/profile.jpeg"
              alt="Aviv Salem Profile"
              className="profile-img"
            />
          </div>

          <p className="hello">Hi, my name is</p>
          <h1 className="name">Aviv Salem</h1>
          <h2 className="role">Salesforce Implementer</h2>

          <p className="summary">
            I&apos;m a recent Information Systems graduate with a strong
            foundation in data analysis, system design, and IT solutions, gained
            through academic coursework and hands-on projects. I&apos;m
            dedicated, loyal, and highly motivated to grow in the tech industry
            and help build user-focused, practical solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="#experience" className="btn secondary">
              Work Experience
            </a>
            <a
              href="/Aviv-CV.docx"
              download="Aviv_Salem_CV.docx"
              className="btn download"
            >
              Download CV
            </a>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main>
        {/* ABOUT / SUMMARY */}

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h3 className="section-title">Projects</h3>

          <div className="grid">
            {/* Chat App Live */}
            <div className="card">
              <h4>Chat App Live</h4>
              <p className="card-subtitle">
                Real-time messaging application with authentication and image
                handling.
              </p>
              <ul>
                <li>
                  Built a responsive chat room using JavaScript, Node.js, and
                  Socket.io for real-time, bi-directional communication.
                </li>
                <li>
                  Integrated MongoDB for persistent storage of users and
                  messages.
                </li>
                <li>
                  Implemented JWT for secure authentication and session
                  management.
                </li>
                <li>
                  Exposed RESTful APIs for registration, login, and chat
                  features.
                </li>
              </ul>
            </div>

            {/* Task Manager */}
            <div className="card">
              <h4>Task Manager</h4>
              <p className="card-subtitle">
                Web application to organize and manage tasks and deadlines.
              </p>
              <ul>
                <li>
                  Built with JavaScript, Node.js, and MongoDB to manage user
                  tasks efficiently.
                </li>
                <li>
                  Developed RESTful APIs for task creation, update, deletion,
                  and retrieval.
                </li>
                <li>
                  Used MongoDB to store tasks, users, and deadlines
                  persistently.
                </li>
              </ul>
            </div>

            {/* TeachHub */}
            <div className="card">
              <h4>TeachHub</h4>
              <p className="card-subtitle">
                Web platform connecting students and tutors for private lessons.
              </p>
              <ul>
                <li>
                  Developed using React, Tailwind CSS, Firebase, and Gemini AI.
                </li>
                <li>
                  Implemented Firebase for storing users, messages, feedback,
                  and more.
                </li>
                <li>
                  Focused on a clear, student-friendly UI and real-world use
                  cases.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section id="experience" className="section">
          <h3 className="section-title">Work Experience</h3>

          <div className="timeline">
            <div className="timeline-item">
              <h4>Full Stack / Frontend Intern – CRM Company</h4>
              <p className="timeline-date">July 2022 – April 2023</p>
              <ul>
                <li>Worked in a full stack role during my degree.</li>
                <li>
                  Developed several small projects and internal tools for the
                  company.
                </li>
                <li>
                  Gained experience with HTML, CSS, JavaScript, jQuery, and
                  more.
                </li>
              </ul>
            </div>
            <div className="timeline-item">
              <h4>Private Java Tutor – Yezreel Valley College</h4>
              <p className="timeline-date">2020 – 2022</p>
              <ul>
                <li>
                  Provided one-on-one tutoring for college students learning
                  Java.
                </li>
                <li>
                  Helped students understand OOP, algorithms, and basic data
                  structures.
                </li>
                <li>
                  Supported students with assignments, debugging, and exam
                  preparation.
                </li>
                <li>
                  Strengthened communication skills and the ability to explain
                  complex concepts simply.
                </li>
              </ul>
            </div>

            <div className="timeline-item">
              <h4>Quality Control – Flex Israel</h4>
              <p className="timeline-date">2018 – 2020</p>
              <ul>
                <li>
                  Performed external inspection of products with strong
                  attention to detail.
                </li>
                <li>
                  Worked with QMS software as part of the quality process.
                </li>
                <li>Developed a high sense of responsibility and precision.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <h3 className="section-title">Education</h3>

          <div className="timeline">
            <div className="timeline-item">
              <h4>B.Sc. in Information Systems</h4>
              <p className="timeline-date">
                October 2020 – July 2023 | Yezreel Valley College, Israel
              </p>
              <ul>
                <li>
                  Gained a strong understanding of technology, business, and
                  information management.
                </li>
                <li>
                  Combined theoretical knowledge with practical projects in
                  data, systems, and development.
                </li>
              </ul>
            </div>

            <div className="timeline-item">
              <h4>Frontend Developer Bootcamp – Appleseeds</h4>
              <p className="timeline-date">
                August 2024 – January 2025 (640 hours)
              </p>
              <ul>
                <li>
                  Intensive program focused on self-learning and team projects.
                </li>
                <li>
                  Worked with HTML, CSS, JavaScript, React, Redux (RTK),
                  TypeScript, Next.js, and OpenAI API.
                </li>
              </ul>
            </div>

            <div className="timeline-item">
              <h4>Full Matriculation – ORT Rogozin, Israel</h4>
              <p className="timeline-date">September 2011 – September 2014</p>
            </div>
          </div>
        </section>

        {/* MILITARY SERVICE */}
        <section id="military" className="section">
          <h3 className="section-title">Military Service</h3>
          <div className="timeline">
            <div className="timeline-item">
              <h4>Border Guard (Magav)</h4>
              <p className="timeline-date">2014 – 2017</p>
              <p className="section-text">
                Completed military service in the Israeli Border Guard (Magav),
                working in high-responsibility, high-pressure environments and
                developing discipline, teamwork, and resilience.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <h3 className="section-title">Skills</h3>

          <div className="grid grid-two">
            <div className="card">
              <h4>Technical</h4>
              <ul>
                <li>Java, Python, JavaScript</li>
                <li>HTML &amp; CSS</li>
                <li>React</li>
                <li>Node.js</li>
                <li>Databases: MongoDB, SQL, Firebase</li>
              </ul>
            </div>

            <div className="card">
              <h4>Professional &amp; Tools</h4>
              <ul>
                <li>Help Desk mindset and support</li>
                <li>Experience with CRM concepts</li>
                <li>Teamwork and communication</li>
                <li>Self-learning and problem solving</li>
              </ul>
            </div>

            <div className="card">
              <h4>Languages</h4>
              <ul>
                <li>Hebrew – Mother tongue</li>
                <li>English – Professional level</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <h3 className="section-title">Contact</h3>
          <p className="section-text">
            If you think I could be a good fit for your team, I&apos;d be happy
            to talk and share more about my projects and experience.
          </p>

          <div className="contact-info">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:avivsalem95@gmail.com">avivsalem95@gmail.com</a>
            </p>
            <p>
              <strong>Phone:</strong> 050-2489751
            </p>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/aviv-salem-85b04a251"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/aviv-salem-85b04a251
              </a>
            </p>
            <p>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/WebNinja95"
                target="_blank"
                rel="noreferrer"
              >
                github.com/WebNinja95
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Aviv Salem. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default CvLanding;
