import { Alert, StyleSheet, View } from "react-native";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useTargetDatabase } from "@/database/useTargetDatabase";

export default function Target() {
  const params = useLocalSearchParams<{id?: string}>();
  const targetDatabase = useTargetDatabase();

  const [isProcessing, setIsProcessing] = useState(false);  
  const [name, setName] = useState('');
  const [amount, setAmount] = useState(0);
  
  async function save() {
    if(!name.trim() || amount <= 0) {
      return Alert.alert('Preencha todos os campos');
    }

    setIsProcessing(true)

    if(params.id) {
      // update
    } else {
      create()
    }
  }

  async function create() {
    try {
      await targetDatabase.create({name, amount})
      Alert.alert("Nova meta", 'Meta criada com sucesso!', [
        {text: 'OK', onPress: () => router.back()}
      ])
    } catch (error) {
      console.log(error)
      Alert.alert("Erro", 'Não foi possível criar a meta.')
      setIsProcessing(false)
    }
  }

    return (
        <View style={styles.container}>
          <PageHeader title="Meta" subtitle="Economize para alcançar seus objetivos"/>
          <View style={{marginTop: 32, gap: 24}}>
            <Input label="Nome da meta" placeholder="Ex: Viagem Fátima" onChangeText={setName} value={name}/>
            <CurrencyInput label="Valor" value={amount} placeholder="R$ 1.000,00" onChangeValue={setAmount}/>
            <Button title="Salvar" isProcessing={isProcessing} onPress={save}/>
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