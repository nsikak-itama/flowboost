export default function Trusted({
  company,
  company1,
  company2,
  company3,
  company4,
  company5,
}) {
  return (
    <section>
        <div className="container">
      <h2>Trusted by multiple companies</h2>
      <div className="companies">
        <div className="company">
          <img src={company} alt="company" />
        </div>
        <div className="company">
          <img src={company1} alt="company1" />
        </div>
        <div className="company">
          <img src={company2} alt="company2" />
        </div>
        <div className="company">
          <img src={company3} alt="company3" />
        </div>
        <div className="company">
          <img src={company4} alt="company4" />
        </div>
        <div className="company">
          <img src={company5} alt="company5" />
        </div>
      </div>

        </div>
    </section>
  );
}
