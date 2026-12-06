import ThreeBackground from "./3d/ThreeBackground";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <main className="auth-page">
      {/* 3D Background */}
      <ThreeBackground />

      {/* Existing Background */}
      <div className="auth-background">
        <span className="background-orb orb-one"></span>
        <span className="background-orb orb-two"></span>
        <span className="background-orb orb-three"></span>
      </div>

      <section className="auth-shell">
        <div className="auth-visual">
          <div className="visual-content">
            <div className="visual-logo">A</div>

            <span className="visual-label">AUTHNOVA</span>

            <h2>
              Secure access.
              <br />
              <span>Beautifully designed.</span>
            </h2>

            <p>
              A modern authentication experience built with clean UI,
              smooth interactions and responsive design.
            </p>

            <div className="visual-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Secure authentication</span>
              </div>

              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Modern user experience</span>
              </div>

              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Fully responsive design</span>
              </div>
            </div>
          </div>

          <div className="visual-decoration decoration-one"></div>
          <div className="visual-decoration decoration-two"></div>
        </div>

        <div className="auth-form-panel">
          <div className="brand">
            <div className="brand-logo">A</div>
            <span>AuthNova</span>
          </div>

          <div className="auth-header">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;