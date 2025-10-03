import { Button, StyleSheet, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { router } from "expo-router";

export default function Index() {
    return (
        <View style={styles.container}>
            <Text>Hello World!</Text>
            <StatusBar style="auto" />

            <Button title="Go to Target" onPress={() => router.navigate('/target')} />
            <Button title="Go to Transaction ID" onPress={() => router.navigate('/transaction/123')} />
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