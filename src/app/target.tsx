import { Button, StyleSheet, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { router } from "expo-router";

export default function Target() {
    return (
        <View style={styles.container}>
          <Text>Target</Text>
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