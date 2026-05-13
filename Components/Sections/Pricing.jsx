export default function Pricing() {
  const reasons = [
    "Up to five users",
    "Basic Automation",
    "Standard Integration",
    "Email support",
    "50 GB Storage",
  ];
  return (
    <section style={{ backgroundColor: "#FAFAFB" }}>
      <div className="container">
        <h2>Simple, Transparent Pricing</h2>
        <p>
          Choose the plan that's right for your team, with flexible options to
          scale as you grow.
        </p>

        <div className="prices">
          <div className="price">
            <h3>Starter</h3>
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <h2>$19/</h2>
              <strong>mo</strong>
            </div>
            <ul>
              {reasons.map((reason) => (
                <li>{reason}</li>
              ))}
            </ul>
            <div className="button">Start</div>
          </div>

          <div className="price">
            <h3>Pro</h3>
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <h2>$19/</h2>
              <strong>mo</strong>
            </div>
            <ul>
              <li>Up to 20 Users</li>
              <li>Automation</li>
              <li>Premium Integrations</li>
              <li>Priority Support</li>
              <li>500 GB Storage</li>
              <li>AI Recommendations</li>
            </ul>
            <div className="button">Start</div>
          </div>

          <div className="price">
            <h3>Custom</h3>
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <h2>$19/</h2>
              <strong>mo</strong>
            </div>
            <ul>
              <li>Unlimited Users</li>
              <li>Custom Workflows</li>
              <li>Dedicated Integrations</li>
              <li>24/7 Phone Support</li>
              <li>Unlimited Storage</li>
              <li>On-Premise Deployment</li>
            </ul>
            <div className="button">Start</div>
          </div>
        </div>
      </div>
    </section>
  );
}
