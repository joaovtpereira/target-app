import {  StyleSheet, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from "expo-router";
import { PageHeader } from "@/components/PageHeader";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { TransactionType } from "@/components/TransactionType";
import { useState } from "react";
import { TransactionsTypes } from "@/utils/TransactionsTypes";

export default function Transaction() {
    const [type, setType] =useState<TransactionsTypes>(TransactionsTypes.Input);

    const params = useLocalSearchParams<{id: string}>();
    return (
        <View style={styles.container}>
            <PageHeader 
                title="Nova transação" 
                subtitle="A cada compra ou venda, registre uma nova transação"
            />
            
            <View style={{marginTop: 32, gap: 24}}>
                <TransactionType selected={type} onChange={setType}/>
                <CurrencyInput label="Valor" value={0} /> 
                <Input label="Motivo (opctional)" placeholder="Ex: Compra no mercado" />
                <Button title="Salvar"/>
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