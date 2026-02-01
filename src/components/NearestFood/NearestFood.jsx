import { useState, useEffect } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Search, MapPin, Loader2 } from "lucide-react";
import './NearestFood.css';
import { assets } from '../../assets/frontend_assets/assets';

const NearestFood = ({ url }) => {
    const [foodName, setFoodName] = useState("");
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);
    const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);
    const [route, setRoute] = useState([]);
    const [distance, setDistance] = useState(null);

    const restaurantMarker = new L.Icon({
        iconUrl: assets.restaurant_icon,
        iconSize: [35, 35],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34],
    });

    const locationMarker = new L.Icon({
        iconUrl: assets.location_icon,
        iconSize: [35, 35],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34],
    });

    // Lấy vị trí người dùng
    const getUserLocation = () => {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = { lat: position.coords.latitude, lng: position.coords.longitude };
                    setUserLocation(location);
                    resolve(location);
                },
                (error) => reject(error)
            );
        });
    };

    // Gọi API OSRM để lấy tuyến đường
    const fetchRoute = async (restaurant) => {
        if (!userLocation) return;

        try {
            const { coordinates } = restaurant.location;
            const url = `https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${coordinates[0]},${coordinates[1]}?overview=full&geometries=geojson`;
            const response = await axios.get(url);
            const routeData = response.data.routes[0];

            const formattedRoute = routeData.geometry.coordinates.map(coord => [coord[1], coord[0]]);
            setRoute(formattedRoute);

            const distanceKm = (routeData.distance / 1000).toFixed(2);
            setDistance(distanceKm);
        } catch (error) {
            console.error("Lỗi lấy tuyến đường từ OSRM:", error);
        }
    };

    // Tìm nhà hàng gần nhất
    const searchRestaurants = async () => {
        if (!foodName) return alert("Nhập tên món ăn!");

        try {
            setLoading(true);
            const location = await getUserLocation();

            const { data } = await axios.get(
                `${url}/api/restaurant/find-nearest?foodName=${foodName}&userLat=${location.lat}&userLng=${location.lng}`
            );

            setRestaurants(data);
            setSelectedRestaurant(null); // Reset lựa chọn nhà hàng khi tìm kiếm mới
            setSelectedRestaurantId(null);
            setRoute([]); // Xóa tuyến đường cũ
            setDistance(null);
        } catch (error) {
            alert("Không tìm thấy nhà hàng!");
        } finally {
            setLoading(false);
        }
    };

    // Chọn nhà hàng để hiển thị tuyến đường
    const handleSelectRestaurant = (restaurant) => {
        setSelectedRestaurant(restaurant);
        setSelectedRestaurantId(restaurant._id);
        fetchRoute(restaurant);
    };

    return (
        <div className="search-nearest">
            <h1>Tìm Nhà Hàng Gần Bạn</h1>

            {/* Thanh tìm kiếm */}
            <div className="search-container">
                <Search className="search-icon" />
                <input
                    type="text"
                    placeholder="Nhập tên món ăn..."
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    className="search-input"
                />
                <button onClick={searchRestaurants} className="search-button">
                    Search
                </button>
            </div>

            {loading && <Loader2 className="animate-spin text-blue-500 mt-4" size={32} />}

            {/* Danh sách nhà hàng */}
            <div className="mt-6 w-full max-w-lg">
                {restaurants.length > 0 ? (
                    restaurants.map((res) => (
                        <div 
                            key={res._id} 
                            className={`restaurant-card ${selectedRestaurantId === res._id ? "selected" : ""}`}
                            onClick={() => handleSelectRestaurant(res)}
                        >
                            <MapPin className="text-red-500 mr-4" size={24} />
                            <div>
                                <h2 className="text-lg font-semibold">{res.name}</h2>
                                <p className="text-gray-600">{res.address}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    !loading && ""
                )}
            </div>

            {selectedRestaurant && distance && (
                <p className="mt-4 text-lg font-semibold text-blue-600">
                    🚗 Quãng đường: {distance} km
                </p>
            )}

            {/* Bản đồ - Chỉ hiển thị khi chọn nhà hàng */}
            {userLocation && selectedRestaurant && (
                <div className="w-full max-w-2xl mt-6">
                    <MapContainer center={[userLocation.lat, userLocation.lng]} zoom={13} className="h-80 w-full rounded-lg shadow-lg">
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                        {/* Vị trí người dùng */}
                        <Marker position={[userLocation.lat, userLocation.lng]} icon={locationMarker}>
                            <Popup>Vị trí của bạn</Popup>
                        </Marker>

                        {/* Nhà hàng được chọn */}
                        <Marker 
                            position={[selectedRestaurant.location.coordinates[1], selectedRestaurant.location.coordinates[0]]}
                            icon={restaurantMarker}
                        >
                            <Popup>
                                <strong>{selectedRestaurant.name}</strong><br />
                                {selectedRestaurant.address}
                            </Popup>
                        </Marker>

                        {/* Vẽ tuyến đường */}
                        {route.length > 0 && <Polyline positions={route} color="blue" />}
                    </MapContainer>
                </div>
            )}
        </div>
    );
};

export default NearestFood;
