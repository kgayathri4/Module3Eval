export const getRestaurants = () => {
    return JSON.parse(localStorage.getItem("restaurants")) || [];
};

export const saveRestaurants = (data) => {
    localStorage.setItem("restaurants", JSON.stringify(data));
};