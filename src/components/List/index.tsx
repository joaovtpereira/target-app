import { colors } from "@/theme/colors";
import { FlatList,FlatListProps,StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { styles } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";
import { Separator } from "../Separator";



type Props<T> = FlatListProps<T> & {
    title: string;
    emptyMessage?: string;
    containerStyle?: StyleProp<ViewStyle>;
}

export function List<T>({title, emptyMessage, containerStyle, data, renderItem, ...rest}: Props<T>) {
    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.title}>{title}</Text>
            <FlatList
                data={data}
                renderItem={renderItem}
                ItemSeparatorComponent={() => <Separator color={colors.gray[200]}/>}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => <Text style={styles.empty}>{emptyMessage}</Text>}
                {...rest}
            />
        </View>
    )
}