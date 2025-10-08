import { Loading } from "@/components/Loading";
import { colors } from "@/theme/colors"
import {
    useFonts,
    Inter_400Regular,
    Inter_700Bold,
    Inter_500Medium
} from "@expo-google-fonts/inter"
import { Stack } from "expo-router"

export default function Layout() {
    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_700Bold,
        Inter_500Medium
    })

    if(!fontsLoaded){
        return <Loading />;
    }

    return (
        <Stack 
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.white },
            }} 
        />
    )
}