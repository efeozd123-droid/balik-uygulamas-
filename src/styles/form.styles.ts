import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createFormStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        flex: {
            flex: 1,
        },
        container: {
            flex: 1,
            backgroundColor: colors.bg,
        },
        header: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 24,
            paddingVertical: 16,
        },
        title: {
            fontSize: 26,
            fontWeight: "700",
            color: colors.text,
        },
        content: {
            paddingHorizontal: 24,
            paddingBottom: 40,
            gap: 16,
        },
        row: {
            flexDirection: "row",
            gap: 12,
        },
        // ---------- YAZI KUTULARI ----------
        field: {
            width: "100%", // yan yana kutular yazıya göre değil, eşit genişlikte olsun
            flexGrow: 1,
            flexShrink: 1,
            minWidth: 0, // yan yana kutuların ekrandan taşmaması için
        },
        label: {
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 6,
            color: colors.textMuted,
        },
        input: {
            borderWidth: 2,
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 16,
            fontWeight: "500",
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
            color: colors.text,
        },
        dateButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            borderWidth: 2,
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
        },
        dateText: {
            fontSize: 16,
            fontWeight: "500",
            color: colors.text,
        },
        // ---------- FOTOĞRAF ----------
        photoArea: {
            gap: 12,
        },
        photoPreview: {
            width: "100%",
            height: 200,
            borderRadius: 16,
            backgroundColor: colors.border,
        },
        photoRemove: {
            position: "absolute",
            top: 10,
            right: 10,
            width: 36,
            height: 36,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.6)",
        },
        photoButton: {
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderWidth: 2,
            borderStyle: "dashed",
            borderRadius: 16,
            paddingVertical: 14,
            borderColor: colors.border,
        },
        photoButtonText: {
            fontSize: 14,
            fontWeight: "600",
            color: colors.text,
        },
        // ---------- KAYDET ----------
        saveButton: {
            height: 54,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 8,
        },
        saveButtonText: {
            fontSize: 17,
            fontWeight: "700",
            color: "#ffffff",
        },
    });

    return styles;
};
