import { View } from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { List } from "@/components/List";
import { Transaction } from "@/components/Transaction";
import { TransactionsTypes } from "@/utils/TransactionsTypes";
import { Button } from "@/components/Button";

const transactions = [
    {
        id: "1",
        value: "R$ 1.000,00",
        date: "01/01/2023",
        description: "Compra no mercado",
        type: TransactionsTypes.Input
    },
    {
        id: "2",
        value: "R$ 1.000,00",
        date: "01/01/2023",
        description: "Compra no mercado",
        type: TransactionsTypes.Output
    }
]

export default function InProgress() {
    const params = useLocalSearchParams<{id: string}>();
    return (
        <View style={{padding: 24, gap: 32, flex: 1,}}>
            <PageHeader title="Apple watch" righButton={{icon: "edit", onPress: () => {}}}/>
            <Progress data={{current: "R$ 1.000,00", target: "R$ 2.000,00", percentage:50}}/>

            <List title="Transações" emptyMessage="Nenhuma transação registrada" data={transactions} renderItem={({item}) => <Transaction data={item} onRemove={() => {}}/>}/>
            <Button title="Adicionar transação" onPress={() => router.navigate(`transaction/${params.id}`)}/>
        </View>
    );
}
