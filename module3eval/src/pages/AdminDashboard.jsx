import { useEffect,useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import {getRestaurants,saveRestaurants} from "../utils/localStorage";

const AdminDashboard = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [form,setForm]=useState({
        restaurantName:"",
        address:"",
        type:"Rajasthani",
        parkingLot: true,
        image:"https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
    });
    useEffect(()=>{
        setRestaurants(getRestaurants());
    },[]);
    const addRestaurant=()=>{
        if(!form.restaurantName || !form.address) {
            alert("Form empty");
            return;
        }
        const newData={
            ...form,
            restaurantId:Date.now(),
        };
        const updated=[...restaurants,newData];
        saveRestaurants(updated);
        setRestaurants(updated);
        alert("Restaurant Added");
        setForm({...form,restaurantName:"",address:""});
    };
    const deleteRestaurant=id=>{
        if(!window.confirm("Are you sure?")) return;
        const updated=restaurants.filter(r=>r.restaurantId!==id);
        saveRestaurants(updated);
        setRestaurants(updated);
        alert("Deleted");
    };
    return(
        <div>
            <h2>Admin Dashboard</h2>
            <input placeholder="Name" value={form.restaurantName} onChange={e=>setForm({...form,restaurantName:e.target.value})}/>
            <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
            <button onClick={addRestaurant}>Add</button>
            {restaurants.map(r=>(
                <RestaurantCard key={r.restaurantId} data={r} isAdmin onDelete={deleteRestaurant}/>
            ))}
        </div>
    );
};

export default AdminDashboard;