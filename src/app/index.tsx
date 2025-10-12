import { Button } from "@/components/Button";
import { HomeHeader } from "@/components/HomeHeader";
import { List } from "@/components/List";
import { Loading } from "@/components/Loading";
import { Target, TargetProps } from "@/components/Target";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StatusBar, StyleSheet, View } from "react-native";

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

export default function Index() {
    const targetDatabase = useTargetDatabase();

    const [isFetching, setIsFetching] = useState(true);
    const [target, setTargets] = useState<TargetProps[]>([])

    async function fetchTargets(): Promise<TargetProps[]> {
      try {
        const response = await targetDatabase.listBySavedValue();

        return response.map(item => ({
          id: String(item.id),
          name: item.name,
          current: `${numberToCurrency(item.current)}`,
          target: `${numberToCurrency(item.amount)}`,
          percentage: item.percentage.toFixed(0) + "%",
        }))

      } catch (error) {
        Alert.alert("Erro", 'Não foi possível carregar as metas.')
        console.log(error)
      }
    }

    async function fetchData() {
      const targetDataPromise = fetchTargets()
      const [targetData] = await Promise.all([targetDataPromise])
      setTargets(targetData)

      setIsFetching(false)
    }

    useFocusEffect(
      useCallback(() => {
        fetchData()
      }, [])
    )

    if(isFetching) {
      return <Loading />
    }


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