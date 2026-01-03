import { use } from "react";
import { useNavigate } from "react-router-dom";

const UpdateRestaurant = () => {
    const { id } = useParams();
    const navigate=useNavigate();
    const [form,setForm]=useState({
        restaurantID:"",
        restuarantName:"",
        address:"",
        type:"Rajasthani",
        parkingLot:true,
        image:""
    });
    useEffect(()=>{
        const restaurants=getRestaurants();
        const currentRestaurant=restaurants.find(r=>r.restaurantID===Number(id));
        if(!currentRestaurant){
            alert("Restaurant not found");
            navigate("/admin/dashboard");
            return;
        }
        setForm(currentRestaurant);
    },[id,navigate]);
    const handleUpdate=()=>{
        if(!form.restuarantName || !form.address) {
            alert("Form should not be empty");
            return;
        }
        if(!confirm("Are you sure you want to update?")) return;
        const restaurants=getRestaurants();
        const updatedRestaurants=restaurants.map(r=>r.restaurantID===form.restaurantID ? form : r);
        saveRestaurants(updatedRestaurants);
        alert("Restaurant updated successfully");
        navigate("/admin/dashboard");
    };
    return(
        <div style={{padding:20}}>
            <h2>Update Restaurant</h2>
            <input placeholder="Restaurant Name" value={form.restuarantName} onChange={e=>setForm({...form,restaurantName:e.target.value})}/>
            <br />
            <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
            <br />
            <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option>Rajasthani</option>
                <option>Gujarati</option>
                <option>Mughlai</option>
                <option>Jain</option>
                <option>Thai</option>
                <option>North Indian</option>
                <option>South Indian</option>
            </select>
            <br />
            <select value={form.parkinglot} onChange={e=>setForm({...form,parkingLot:e.target.value==="true"})}>
                <option value={true}>Parking Available</option>
                <option value={false}>No Parking</option>
            </select>
            <br />
            <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/>
            <br />
            <button onClick={handleUpdate}>Update</button>
        </div>
    );
};

export default UpdateRestaurant;