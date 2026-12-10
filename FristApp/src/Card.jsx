import App from "./App";
import pic from "./assets/ht.jpg";
function Card(){
    return(
        <div className="card">
            <img className = "card-image" src={pic} alt="Profile pucture"></img>
            <h2 className="ti">Anmol Shakya</h2>
            <p className="ti1">Web Developer</p>
            
        </div>
    );

}
export default Card