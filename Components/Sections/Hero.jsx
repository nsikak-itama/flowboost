
export default function Hero({heroImg}){
    return(
    <section>
        <div className="box">
            <h1>Simplify Your Workflow. Amplify Your Results</h1>
            <p>Our AI-powered platform automates your tedious tasks so you can focus on what truly matters — growing your business</p>
            <div className="cta">
                <button style={{background: "#0F74C7", color: "white"}}>Start Free Trial</button>
                <button style={{background: "#E7F1F9"}}>See it in action</button>
            </div>
            <img src={heroImg} alt="" />
        </div>
    </section>
    )
}