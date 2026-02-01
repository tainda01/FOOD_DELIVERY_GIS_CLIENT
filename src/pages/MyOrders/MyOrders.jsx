import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/frontend_assets/assets";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const MyOrders = () => {
    const { url, token } = useContext(StoreContext);
    const [data, setData] = useState([]);
    const [tracking, setTracking] = useState(null);
    const [distance, setDistance] = useState(0);
    const [realTimeRoute, setRealTimeRoute] = useState([]);
    const [shipperPosition, setShipperPosition] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const shipperMarker = new L.Icon({
        iconUrl: assets.shipper_icon,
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

    const fetchOrders = async () => {
        const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
        setData(response.data.data);
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    useEffect(() => {
        if (tracking && tracking.orderId) {
            const interval = setInterval(() => {
                trackOrder(tracking.orderId); 
            }, 5000);
    
            return () => clearInterval(interval);
        }
    }, [tracking]);

    useEffect(() => {
        if (distance < 1 && distance > 0) {
            alert("Shipper sắp đến nơi, hãy chuẩn bị nhận hàng!");
        }
    }, [distance]);
    
    const [lastShipperPosition, setLastShipperPosition] = useState(null);

    const trackOrder = async (orderId) => {
        
        setSelectedOrder(orderId);
    
        try {
            const response = await axios.post(`${url}/api/order/track`, { orderId }, { headers: { token } });
            const { shipperLocation, deliveryLocation } = response.data;
    
            setTracking({ orderId, shipperLocation, deliveryLocation });
    
            const newShipperPosition = [shipperLocation.coordinates[1], shipperLocation.coordinates[0]];
    
            // Chỉ cập nhật nếu vị trí shipper thay đổi
            if (!lastShipperPosition || (lastShipperPosition[0] !== newShipperPosition[0] || lastShipperPosition[1] !== newShipperPosition[1])) {
                setShipperPosition(newShipperPosition);
                setLastShipperPosition(newShipperPosition); // Lưu vị trí mới
    
                // Gọi API OSRM để lấy tuyến đường
                const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${shipperLocation.coordinates[0]},${shipperLocation.coordinates[1]};${deliveryLocation.coordinates[0]},${deliveryLocation.coordinates[1]}?overview=full&geometries=geojson`;
                const osrmResponse = await axios.get(osrmUrl);
    
                if (osrmResponse.data.routes.length > 0) {
                    const routeCoordinates = osrmResponse.data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
                    setRealTimeRoute(routeCoordinates);
                    setDistance((osrmResponse.data.routes[0].distance / 1000).toFixed(2));
                }
            }
        } catch (error) {
            console.error("Error tracking order:", error);
        }
    };
    

    useEffect(() => {
        if (distance < 1 && distance > 0) {
            alert("Shipper sắp đến nơi, hãy chuẩn bị nhận hàng!");
        }
    }, [distance]);

    return (
        <div className="my-orders">
            <h2>My Orders</h2>
            <div className="container">
                {data.map((order, index) => (
                    <div key={index} className={`my-orders-order ${selectedOrder === order._id ? "selected-order" : ""}`}>
                        <img src={assets.parcel_icon} alt="" />
                        <p>
                            {order.items.map((item, i) =>
                                i === order.items.length - 1 ? item.name + " x " + item.quantity : item.name + " x " + item.quantity + ", "
                            )}
                        </p>
                        <p>${order.amount}.00</p>
                        <p>Items: {order.items.length}</p>
                        <p>
                            <span>&#x25cf;</span>
                            <b>{order.status}</b>
                        </p>
                        <button className="" onClick={() => trackOrder(order._id)}>Track Order</button>
                    </div>
                ))}
            </div>

            {tracking && (
                <div className="map-container">
                    <h3>Tracking Order</h3>
                    <p><b>Khoảng cách còn lại:</b> {distance} km</p>
                    <MapContainer center={[tracking.deliveryLocation.coordinates[1], tracking.deliveryLocation.coordinates[0]]} zoom={13} style={{ height: "400px", width: "100%" }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <Marker position={[tracking.deliveryLocation.coordinates[1], tracking.deliveryLocation.coordinates[0]]} icon={locationMarker} />
                        {shipperPosition && <Marker position={shipperPosition} icon={shipperMarker} />}
                        {realTimeRoute.length > 1 && (
                            <Polyline positions={realTimeRoute} color="red" />
                        )}
                    </MapContainer>
                </div>
            )}
        </div>
    );
};

export default MyOrders;
