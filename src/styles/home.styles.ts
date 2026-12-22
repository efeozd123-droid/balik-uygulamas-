import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createHomeStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        loadingContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        loadingText: {
            marginTop: 20,
            fontSize: 18,
            fontWeight: "500",
            color: colors.text,
        },
        // ---------- HEADER ----------
        header: {
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: 16,
        },
        titleContainer: {
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
        },
        iconContainer: {
            width: 56,
            height: 56,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        titleTextContainer: {
            flex: 1,
        },
        title: {
            fontSize: 30,
            fontWeight: "700",
            letterSpacing: -1,
            marginBottom: 4,
            color: colors.text,
        },
        subtitle: {
            fontSize: 16,
            fontWeight: "500",
            color: colors.textMuted,
        },
        progressContainer: {
            marginTop: 4,
        },
        progressLabel: {
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 8,
            color: colors.textMuted,
        },
        progressBarContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
        },
        progressBar: {
            flex: 1,
            height: 12,
            borderRadius: 6,
            overflow: "hidden",
            backgroundColor: colors.border,
        },
        progressFill: {
            height: "100%",
            borderRadius: 6,
        },
        progressText: {
            fontSize: 16,
            fontWeight: "700",
            minWidth: 40,
            textAlign: "right",
            color: colors.success,
        },
        // ---------- ARAMA VE FİLTRE ----------
        filterSection: {
            gap: 12,
            paddingBottom: 8,
        },
        searchBox: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginHorizontal: 24,
            paddingHorizontal: 16,
            borderWidth: 2,
            borderRadius: 16,
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
        },
        searchInput: {
            flex: 1,
            minWidth: 0,
            paddingVertical: 12,
            fontSize: 16,
            fontWeight: "500",
            color: colors.text,
        },
        chipRow: {
            gap: 8,
            paddingHorizontal: 24,
        },
        chip: {
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderWidth: 1,
            borderRadius: 20,
            backgroundColor: colors.surface,
            borderColor: colors.border,
        },
        chipActive: {
            backgroundColor: "#0369a1",
            borderColor: "#0369a1",
        },
        chipText: {
            fontSize: 14,
            fontWeight: "600",
            color: colors.text,
        },
        chipTextActive: {
            color: "#ffffff",
        },
        // ---------- EKLE BUTONU ----------
        addButtonWrapper: {
            position: "absolute",
            right: 24,
            bottom: 24,
        },
        addButton: {
            width: 64,
            height: 64,
            borderRadius: 32,
            justifyContent: "center",
            alignItems: "center",
            elevation: 8,
        },
        // ---------- AV LİSTESİ ----------
        avList: {
            flex: 1,
        },
        avListContent: {
            paddingHorizontal: 24,
            paddingBottom: 100,
        },
        avItem: {
            flexDirection: "row",
            alignItems: "flex-start",
            gap: 16,
            marginVertical: 8,
            padding: 16,
            borderRadius: 20,
            shadowColor: colors.shadow,
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 8,
        },
        avPhoto: {
            width: 84,
            height: 84,
            borderRadius: 14,
            justifyContent: "center",
            alignItems: "center",
        },
        avTextContainer: {
            flex: 1,
        },
        avTitleRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
        },
        avTitle: {
            flex: 1,
            fontSize: 18,
            fontWeight: "700",
            color: colors.text,
        },
        avWeight: {
            fontSize: 18,
            fontWeight: "800",
            color: colors.primary,
        },
        avDetailRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            marginBottom: 4,
        },
        avDetailText: {
            fontSize: 15,
            fontWeight: "500",
            color: colors.textMuted,
        },
        avNote: {
            fontSize: 15,
            fontStyle: "italic",
            marginTop: 4,
            color: colors.text,
        },
        badge: {
            alignSelf: "flex-start",
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 10,
            marginTop: 8,
            backgroundColor: colors.success,
        },
        badgeText: {
            fontSize: 12,
            fontWeight: "700",
            color: "#ffffff",
        },
        avActions: {
            flexDirection: "row",
            gap: 12,
            marginTop: 16,
        },
        actionButton: {
            width: 44,
            height: 44,
            borderRadius: 22,
            justifyContent: "center",
            alignItems: "center",
        },
        // ---------- BÜYÜK FOTOĞRAF ----------
        photoModal: {
            flex: 1,
            justifyContent: "center",
            backgroundColor: "rgba(0,0,0,0.92)",
        },
        photoModalImage: {
            width: "100%",
            height: "80%",
        },
        // ---------- BOŞ LİSTE ----------
        emptyContainer: {
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 60,
        },
        emptyIconContainer: {
            width: 120,
            height: 120,
            borderRadius: 60,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
        },
        emptyText: {
            fontSize: 24,
            fontWeight: "700",
            marginBottom: 8,
            color: colors.text,
        },
        emptySubtext: {
            fontSize: 17,
            textAlign: "center",
            paddingHorizontal: 40,
            lineHeight: 24,
            color: colors.textMuted,
        },
    });

    return styles;
};
