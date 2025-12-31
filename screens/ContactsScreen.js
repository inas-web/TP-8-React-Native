import * as Contacts from "expo-contacts";
import { View, Text, Button, FlatList } from "react-native";
import { useState } from "react";

export default function ContactsScreen() {
    const [contacts, setContacts] = useState([]);

    const loadContacts = async () => {
        const { status } = await Contacts.requestPermissionsAsync();
        if (status !== "granted") return;
        
        const { data } = await Contacts.getContactsAsync({
            fields: [Contacts.Fields.Name],
        });
        setContacts(data);
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Button title="Charger contacts" onPress={loadContacts} />
            <FlatList
                data={contacts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Text style={{ padding: 10 }}>{item.name}</Text>
                )}
                style={{ marginTop: 20 }}
            />
        </View>
    );
}