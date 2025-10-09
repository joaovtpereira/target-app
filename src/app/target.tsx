import { StyleSheet, View } from "react-native";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";

export default function Target() {
    return (
        <View style={styles.container}>
          <PageHeader title="Meta" subtitle="Economize para alcançar seus objetivos"/>
          <View style={{marginTop: 32, gap: 24}}>
            <Input label="Nome da meta" placeholder="Ex: Viagem Fátima"/>
            <CurrencyInput label="Valor" value={0} placeholder="R$ 1.000,00"/>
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