export default function Features({
  reports,
  collaboration,
  recommendations, 
  secure,
}) {
  return (
    <section style={{ backgroundColor: "#0F74C7", color: "#FFFFFF" }} className="Features">
      <div className="container">
        <h2>Features</h2>
        <p>
          Discover how FlowBoost transforms the way you work, making every day
          more productive and less stressful.
        </p>
        <div className="feature-list">
          <div className="feature">
            <div className="feature-img">
              <img src={reports} alt="Reports" />
            </div>

            <h3>Automated Reports in Seconds</h3>

            <p>
              Generate comprehensive reports effortlessly with pre-built
              templates and scheduled delivery.
            </p>
          </div>
          <div className="feature">
            <div className="feature-img">
              <img src={collaboration} alt="Collaboration" />
            </div>
            <h3>Team Collaboration Made Easy</h3>

            <p>
              Share tasks, files, and feedback seamlessly, keeping everyone on
              the same page.
            </p>
          </div>
          <div className="feature">
            <div className="feature-img">
              <img src={recommendations} alt="Recommendations" />
            </div>
              <h3>AI-Powered Recommendations</h3>
            <p>
              Get intelligent suggestions to optimize workflows and identify
              improvement areas.
            </p>
          </div>
          <div className="feature">
            <div className="feature-img">
              <img src={secure} alt="Security" />
            </div>
              <h3>Secure & Reliable</h3>
            <p>
              Your data is protected with enterprise-grade security and 99.9%
              uptime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
