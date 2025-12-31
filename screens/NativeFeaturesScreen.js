import { View, Text, TouchableOpacity } from "react-native";

export default function NativeFeaturesScreen({ navigation }) {
    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
                Fonctionnalités natives
            </Text>
            
            <TouchableOpacity 
                onPress={() => navigation.navigate("Caméra")}
                style={{ padding: 15, backgroundColor: "#f0f0f0", marginBottom: 10, borderRadius: 8 }}
            >
                <Text>[ ] Caméra</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                onPress={() => navigation.navigate("Localisation")}
                style={{ padding: 15, backgroundColor: "#f0f0f0", marginBottom: 10, borderRadius: 8 }}
            >
                <Text>[ ] Géolocalisation</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                onPress={() => navigation.navigate("Contacts")}
                style={{ padding: 15, backgroundColor: "#f0f0f0", marginBottom: 10, borderRadius: 8 }}
            >
                <Text>[ ] Contacts</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                onPress={() => navigation.navigate("Notifications")}
                style={{ padding: 15, backgroundColor: "#f0f0f0", marginBottom: 10, borderRadius: 8 }}
            >
                <Text>[ ] Notifications</Text>
            </TouchableOpacity>
        </View>
    );
}