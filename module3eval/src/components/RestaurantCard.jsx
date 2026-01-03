import { useNavigate } from "react-router-dom";

const RestaurantCard=({data,isAdmin,onDelete})=>{
    const navigate=useNavigate();
    return(
        <div style={{border:"1px solid gray",margin:10,padding:10}}>
            <img src={data.image} width="200" alt="" />
            <h3>{data.restuarantName}</h3>
            <p>{data.address}</p>
            <p>{data.type}</p>
            <p>Parking: {data.parkingLot ? "Yes" : "No"}</p>
            {isAdmin && (
                <>
                    <button onClick={()=>navigate(`/admin/restuarants/update/${data.restaurantId}`)}>Update</button>
                    <button onClick={()=>onDelete(data.restuarantId)}>Delete</button>
                </>
            )}
        </div>
    );
};

export default RestaurantCard;
