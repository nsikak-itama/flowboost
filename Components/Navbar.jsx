import Flowboost from "../src/assets/FlowBoost.svg"
import Menu from "../src/assets/bars-solid-full.svg"


function toggleMenu(){
    const anchors = document.querySelector(".anchors");
    const actions = document.querySelector(".actions");
    anchors.classList.toggle("hide");
    actions.classList.toggle("hide");
}

export default function Navbar(){
    return (
         <nav>
            <div className="items">
                <div className="grow">
                    <img src={Flowboost} alt="Flowboost logo" />
                    <img src={Menu} alt="Menu icon" className="menu-icon" style={{width: "24px", height: "24px"}} onClick={toggleMenu}/>
                </div>
                
                <div className="anchors">
                 <a href="">Product</a>
                 <a href="">Features</a>
                 <a href="">Pricing</a>
                 <a href="">Contact</a>
                </div>

                <div className="actions">
                    <div style={{color: "#0F74C7"}}>Log in</div>
                    <div style={{color: "#FFFFFF", backgroundColor: "#0F74C7"}}>Start free trial</div>
                </div>
            </div>
          </nav>
    )
}