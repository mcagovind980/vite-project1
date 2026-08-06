import "./About.css";

function About() {
  return (
    <div className="about">

      <div className="about-header">
        <h1>About Employee Management System</h1>
        <p>
          A modern React application to manage employee information
          efficiently with CRUD operations, API integration, search,
          pagination and responsive design.
        </p>
      </div>

      <div className="about-container">

        <div className="about-card">
          <h2>🎯 Our Mission</h2>

          <p>
            To simplify employee management by providing an easy,
            secure and user-friendly application built with React.
          </p>
        </div>

        <div className="about-card">
          <h2>🚀 Our Vision</h2>

          <p>
            Build scalable web applications using modern technologies
            and deliver a better user experience.
          </p>
        </div>

        <div className="about-card">
          <h2>💡 Features</h2>

          <ul>
            <li>Employee CRUD</li>
            <li>REST API Integration</li>
            <li>Search Employees</li>
            <li>Pagination</li>
            <li>Responsive Design</li>
            <li>React Router</li>
            <li>Axios API</li>
            <li>Reusable Components</li>
          </ul>
        </div>

      </div>

      <div className="technology">

        <h2>Technology Stack</h2>

        <div className="tech-grid">

          <div className="tech-card">
            <h3>React</h3>
          </div>

          <div className="tech-card">
            <h3>JavaScript</h3>
          </div>

          <div className="tech-card">
            <h3>Axios</h3>
          </div>

          <div className="tech-card">
            <h3>CSS3</h3>
          </div>

          <div className="tech-card">
            <h3>React Router</h3>
          </div>

          <div className="tech-card">
            <h3>REST API</h3>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;