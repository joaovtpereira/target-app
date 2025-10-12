import { Alert, View } from "react-native";

import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { List } from "@/components/List";
import { Transaction } from "@/components/Transaction";
import { TransactionsTypes } from "@/utils/TransactionsTypes";
import { Button } from "@/components/Button";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { useCallback, useState } from "react";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { Loading } from "@/components/Loading";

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
    const targetDatabase = useTargetDatabase();
    const params = useLocalSearchParams<{ id: string }>();

    const [isFetching, setIsFetching] = useState(true);
    const [details, setDetails] = useState({
        id: "",
        name: "",
        current: "R$ 0,00",
        target: "R$ 0,00",
        percentage: 0
    });

    async function fetchDetails() {
        try {
            const response = await targetDatabase.show(Number(params.id));
            setDetails({
                id: String(response.id),
                name: response.name,
                current: `${numberToCurrency(response.current)}`,
                target: `${numberToCurrency(response.amount)}`,
                percentage: response.percentage,
            })
        } catch (error) {
            Alert.alert("Erro", 'Não foi possível carregar os detalhes da meta.')
            console.log(error)
        }
    }

    async function fetchData() {
        const fetchDetailsPromise = fetchDetails()
        await Promise.all([fetchDetailsPromise])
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
        <View style={{ padding: 24, gap: 32, flex: 1, }}>
            <PageHeader title={details.name} righButton={{ icon: "edit", onPress: () => { router.navigate(`target?id=${params.id}`)} }} />
            <Progress data={details} />

            <List title="Transações" emptyMessage="Nenhuma transação registrada" data={transactions} renderItem={({ item }) => <Transaction data={item} onRemove={() => { }} />} />
            <Button title="Adicionar transação" onPress={() => router.navigate(`transaction/${params.id}`)} />
        </View>
    );
}
