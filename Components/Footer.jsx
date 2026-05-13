export default function Footer({facebook, youtube, twitter, instagram, linkedin}){
    return(
        <footer>
            <div className="container2">
                <p>FlowBoost@ 2025. All rights reserved.</p>
                
                <div className="links">
                    <div className="link"><a href="Home">Home</a></div>
                    <div className="link"><a href="About">About</a></div>
                    <div className="link"><a href="Partners">Partners</a></div>
                </div>

                <div className="social-media">
                    <img src={youtube} alt="youtube"/>
                    <img src={facebook} alt="facebook"/>
                    <img src={twitter} alt="twitter"/>
                    <img src={instagram} alt="instagram"/>
                </div>
            </div>
        </footer>
    )
}