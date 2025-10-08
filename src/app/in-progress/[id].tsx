import { Button, StyleSheet, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from "expo-router";


export default function InProgress() {
    const params = useLocalSearchParams<{id: string}>();
    return (
        <View style={styles.container}>
            <Text>{params.id}</Text>
            <StatusBar style="auto" />

            <Button title="Go back" onPress={() => router.back()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});