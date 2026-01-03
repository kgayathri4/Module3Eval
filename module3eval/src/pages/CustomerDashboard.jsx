import RestaurantCard from "../components/RestaurantCard";
import { useEffect,useState } from "react";
import {getRestaurants} from "../utils/localStorage";
const CustomerDashboard = () => {
    const [restuarants, setRestaurants] = useState([]);
    useEffect(()=>{
        setRestaurants(getRestaurants());
    },[]);
    return(
        <div>
            <h2>Customer Dashboard</h2>
            {restuarants.map(r=>{
                <RestaurantCard key={r.restuarantId} data={r} />;
            })}
        </div>
    );
};

export default CustomerDashboard;