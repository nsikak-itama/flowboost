export default function Reviews({user1, user2, user3}) {
  return (
    <section>
      <div className="container">
        <h2>Reviews</h2>
        <p>Don't just take our word for it. Hear from real users who've transformed their workflows with FlowBoost.</p>
        <div className="reviews">
            <div className="review">
                <p>
                    “Since switching to FlowBoost, our productivity has doubled. The automation features are a game-changer for our marketing team.”
                </p>
                <div className="reviewer">
                    <img src={user1} alt="user-img" />
                    <div className="details">
                        <strong>Sarah Chen</strong>
                        <p>Marketing Director Alpha Inc.</p>
                    </div>
                </div>
            </div>

            <div className="review">
                <p>
                    “FlowBoost has streamlined our client onboarding process, saving us countless hours each week. The AI recommendations are surprisingly accurate!”
                </p>
                <div className="reviewer">
                    <img src={user2} alt="user-img" />
                    <div className="details">
                        <strong>David Rodriguez</strong>
                        <p>Operations Manager, Beta Solutions</p>
                    </div>
                </div>
            </div>

            <div className="review">
                <p>
                    “The team collaboration tools are intuitive and powerful. We finally have a single source of truth for all our projects. Highly recommend!”
                </p>
                <div className="reviewer">
                    <img src={user3} alt="user-img" />
                    <div className="details">
                        <strong>Emily White</strong>
                        <p>Project Lead, Gamma Innovations</p>
                    </div>
                </div>
            </div>

            
        </div>
      </div>
    </section>
  );
}
