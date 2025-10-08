import { StyleSheet, View } from "react-native";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

export default function Target() {
    return (
        <View style={styles.container}>
          <PageHeader title="Meta" subtitle="Economize para alcançar seus objetivos"/>
          <View style={{marginTop: 32, gap: 24}}>
            <Input label="Nome da meta" placeholder="Ex: Viagem Fátima"/>

            <Button title="Salvar" />
          </View>
        </View>
      );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24
  },
});