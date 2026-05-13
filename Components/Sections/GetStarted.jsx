export default function Started({ step1, step2, step3 }) {
  return (
    <section>
      <div className="container">
        <h2>Get started in 3 simple steps</h2>
        <p>
          FlowBoost is designed for a quick and easy setup, so you can start
          boosting your productivity in minutes.
        </p>
        <div className="steps">
          <div className="step">
            <div style={{backgroundColor: "#0F74C7"}} ><p>1</p></div>
            <div style={{backgroundColor: "#E7F1F9"}}>
              <img src={step1} alt="Register" />
            </div>
            <h3>Sign Up in Seconds</h3>
            <p>
              Create your FlowBoost account with just a few clicks. No credit
              card required to start your free trial.
            </p>
          </div>
          <div className="step">
            <div style={{backgroundColor: "#0F74C7"}}><p>2</p></div>
            <div style={{backgroundColor: "#E7F1F9"}}>
              <img src={step2} alt="Register" />
            </div>
            <h3>Connect Your Tools</h3>
            <p>
              Integrate seamlessly with your favorite apps like Slack, Google
              Workspace, Salesforce, and more.
            </p>
          </div>
          <div className="step">
            <div style={{backgroundColor: "#0F74C7"}}><p>3</p></div>
            <div style={{backgroundColor: "#E7F1F9"}}>
              <img src={step3} alt="Register" />
            </div>
            <h3>Automate & Grow</h3>
            <p>
              Set up your first automated workflow, watch your productivity
              soar, and focus on strategic growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
