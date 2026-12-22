import {View, Text, ScrollView, StatusBar, TouchableOpacity} from 'react-native'
import React, {ReactNode} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";

interface Props {
    baslik : string;
    ikon : IoniconsIconName;
    children : ReactNode;
    onGeri? : () => void; // verilirse başlığın solunda geri tuşu çıkar
}

// İkonlu başlığı ve kaydırılabilir içeriği olan ortak sayfa düzeni
const SayfaDuzeni = ({baslik, ikon, children, onGeri} : Props) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <LinearGradient colors={colors.gradients.background} style={settingsStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle} />
            <SafeAreaView style={settingsStyles.safeArea} edges={["top", "left", "right"]}>
                <View style={settingsStyles.header}>
                    <View style={settingsStyles.titleContainer}>
                        {onGeri && (
                            <TouchableOpacity onPress={onGeri} hitSlop={12} style={settingsStyles.backButton} accessibilityRole="button" accessibilityLabel="Geri">
                                <Ionicons name="chevron-back" size={28} color={colors.primary}/>
                            </TouchableOpacity>
                        )}
                        <LinearGradient colors={colors.gradients.primary} style={settingsStyles.iconContainer}>
                            <Ionicons name={ikon} size={28} color="white" />
                        </LinearGradient>
                        <Text style={settingsStyles.title}>{baslik}</Text>
                    </View>
                </View>
                <ScrollView
                    style={settingsStyles.scrollView}
                    contentContainerStyle={settingsStyles.content}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default SayfaDuzeni
