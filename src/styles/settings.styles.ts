import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createSettingsStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        header: {
            paddingHorizontal: 24,
            paddingVertical: 32,
            paddingBottom: 24,
        },
        backButton: {
            marginRight: 8,
        },
        titleContainer: {
            flexDirection: "row",
            alignItems: "center",
        },
        iconContainer: {
            width: 56,
            height: 56,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        title: {
            fontSize: 32,
            fontWeight: "700",
            letterSpacing: -1,
            color: colors.text,
        },
        scrollView: {
            flex: 1,
        },
        content: {
            paddingHorizontal: 20,
            gap: 20,
            paddingBottom: 120,
        },
        section: {
            borderRadius: 20,
            padding: 24,
            shadowColor: colors.shadow,
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 8, // Android gölgesi
        },
        sectionTitle: {
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 20,
            letterSpacing: -0.5,
            color: colors.text,
        },
        sectionTitleDanger: {
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 20,
            letterSpacing: -0.5,
            color: colors.danger,
        },
        statsContainer: {
            gap: 16,
        },
        statCard: {
            flexDirection: "row",
            alignItems: "center",
            padding: 20,
            borderRadius: 16,
            borderLeftWidth: 4,
        },
        statIconContainer: {
            marginRight: 16,
        },
        statIcon: {
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
        },
        statText: {
            flex: 1,
        },
        statNumber: {
            fontSize: 28,
            fontWeight: "800",
            letterSpacing: -1,
            color: colors.text,
        },
        statLabel: {
            fontSize: 14,
            fontWeight: "600",
            marginTop: 2,
            color: colors.textMuted,
        },
        settingItem: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 20,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        settingLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        settingIcon: {
            width: 36,
            height: 36,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        settingText: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.text,
        },
        actionButton: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 20,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        actionLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        actionIcon: {
            width: 36,
            height: 36,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        actionText: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.text,
        },
        actionTextDanger: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.danger,
        },
        // ---------- GRAFİK VE LİSTELER ----------
        chart: {
            flexDirection: "row",
            alignItems: "flex-end",
            gap: 12,
        },
        chartColumn: {
            flex: 1,
            alignItems: "center",
        },
        chartValue: {
            fontSize: 14,
            fontWeight: "700",
            marginBottom: 4,
            color: colors.text,
        },
        chartBar: {
            width: 24,
            borderTopLeftRadius: 4,
            borderTopRightRadius: 4,
            backgroundColor: colors.primary,
        },
        chartLabel: {
            alignSelf: "stretch",
            paddingTop: 8,
            fontSize: 13,
            fontWeight: "600",
            textAlign: "center",
            color: colors.textMuted,
        },
        chartAxis: {
            height: 1,
            backgroundColor: colors.border,
        },
        listRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        listText: {
            flex: 1,
        },
        listTitle: {
            fontSize: 16,
            fontWeight: "700",
            color: colors.text,
        },
        listSubtitle: {
            fontSize: 14,
            fontWeight: "500",
            marginTop: 2,
            color: colors.textMuted,
        },
        listValue: {
            fontSize: 16,
            fontWeight: "800",
            color: colors.primary,
        },
        // ---------- HAVA DURUMU ----------
        citySearch: {
            flexDirection: "row",
            gap: 12,
        },
        cityInput: {
            flex: 1,
            minWidth: 0,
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
        cityButton: {
            width: 52,
            height: 52,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
        },
        weatherNow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 20,
        },
        temperature: {
            fontSize: 44,
            fontWeight: "800",
            letterSpacing: -1,
            color: colors.text,
        },
        notice: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            borderWidth: 2,
        },
        sourceText: {
            fontSize: 13,
            textAlign: "center",
            textDecorationLine: "underline",
            color: colors.textMuted,
        },
        // ---------- BALIKÇI DAYILAR ----------
        dayiGrid: {
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 12,
        },
        dayiCard: {
            flexGrow: 1,
            flexBasis: "45%",
            alignItems: "center",
            padding: 14,
            borderRadius: 16,
            borderWidth: 2,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        dayiCardActive: {
            borderColor: colors.primary,
        },
        dayiFace: {
            fontSize: 40,
            marginBottom: 6,
        },
        dayiBan: {
            marginTop: 4,
            fontSize: 13,
            fontWeight: "700",
            color: colors.danger,
        },
        bubble: {
            padding: 18,
            borderRadius: 18,
            borderTopLeftRadius: 4,
            backgroundColor: colors.gradients.empty[0],
        },
        bubbleText: {
            fontSize: 17,
            lineHeight: 25,
            fontWeight: "500",
            color: colors.text,
        },
        // ---------- HAKKINDA ----------
        paragraph: {
            fontSize: 16,
            lineHeight: 24,
            fontWeight: "500",
            color: colors.textMuted,
        },
        infoRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingVertical: 8,
        },
        infoText: {
            flex: 1,
            fontSize: 16,
            fontWeight: "500",
            color: colors.text,
        },
    });

    return styles;
};
