import { colors, fontFamily } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.blue[500],
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: colors.white,
    fontFamily: fontFamily.medium,
    fontSize: 14,
  },
});
