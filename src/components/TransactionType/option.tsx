import { TransactionsTypes } from "@/utils/TransactionsTypes";
import { ColorValue, Pressable, PressableProps, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/theme";


type Props = PressableProps & {
    isSelected: boolean;
    title: string;
    icon: keyof typeof MaterialIcons.glyphMap
    selectedColor: ColorValue
}
export function Option({isSelected, title, icon, selectedColor, ...rest}: Props) {
    return (
        <Pressable style={[styles.option, isSelected ? {backgroundColor: selectedColor} : null]} {...rest}>
            <MaterialIcons name={icon} size={24} color={isSelected ? colors.white : colors.gray[500]} />
            <Text style={[styles.titleOption, isSelected ? {color: colors.white} : null]}>
                {title}
            </Text>
        </Pressable>
    )
}