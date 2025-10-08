import { colors } from "@/theme/colors";
import {TouchableOpacity, TouchableOpacityProps,Text, ActivityIndicator } from "react-native";
import { styles } from "./styles";

export type Props = TouchableOpacityProps & {
    title: string;
    isProcessing?: boolean;
}

export function Button({title, isProcessing = false, ...rest}: Props) {
    return (
        <TouchableOpacity style={styles.container} {...rest}>
            <Text style={styles.title}>
                {isProcessing ? <ActivityIndicator size="small" color={colors.white} /> : title}
            </Text>
        </TouchableOpacity>
    )
}