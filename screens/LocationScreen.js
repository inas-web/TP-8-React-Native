import * as Location from "expo-location";
import { View, Text, Button } from "react-native";
import { useState } from "react";

export default function LocationScreen() {
    const [location, setLocation] = useState(null);

    const getLocation = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return;
        
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
    };

    return (
        <View style={{ padding: 20 }}>
            <Button title="Obtenir position" onPress={getLocation} />
            {location && (
                <Text style={{ marginTop: 20 }}>
                    Lat: {location.latitude.toFixed(6)} | Lng: {location.longitude.toFixed(6)}
                </Text>
            )}
        </View>
    );
}