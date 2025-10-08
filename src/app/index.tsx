import { Button } from "@/components/Button";
import { HomeHeader } from "@/components/HomeHeader";
import { List } from "@/components/List";
import { Target } from "@/components/Target";
import { router } from "expo-router";
import { StatusBar, StyleSheet, View } from "react-native";

const summary = {
  total: "R$ 1.000,00",
  input: {
    label: "Entradas",
    value: "R$ 8.400,00"
  },
  output: {
    label: "Saídas",
    value: "-R$ 7.400,00"
  }
}

const target = [{
  id: "1",
  name: "Viagem Fátima",
  percentage: "10%",
  current: "R$ 1.000,00",
  target: "R$ 10.000,00"
},
{
  id: "2",
  name: "Comprar casa",
  percentage: "0%",
  current: "R$ 0,00",
  target: "R$ 300.000,00"
}]

export default function Index() {
    return (
        <View style={styles.container}>
          <StatusBar barStyle="light-content" />
          <HomeHeader data={summary}/>
          <List 
            data={target} 
            renderItem={({item}) => <Target data={item} onPress={() => router.navigate(`in-progress/${item.id}`)}/>}
            title="Metas"
            emptyMessage="Nenhuma meta registrada"
            keyExtractor={(item) => item.id}
            containerStyle={{paddingHorizontal: 24}}
          />

          <View style={{paddingBottom: 24, paddingHorizontal: 24}}>
            <Button title="Nova meta" onPress={() => router.navigate("target")}/>
          </View>
        </View>
      );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});