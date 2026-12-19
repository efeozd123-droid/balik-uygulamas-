import {View, Text, ScrollView} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import ProgressStats from "@/components/ProgressStats";
import Tercihler from "@/components/Tercihler";
import Tehlike from "@/components/Tehlike";

const Settings = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <LinearGradient
            colors={colors.gradients.background}
            style={settingsStyles.container}>
            <SafeAreaView style={settingsStyles.safeArea}>
                {/* HEADER */}
                <View style={settingsStyles.header}>
                    <View style={settingsStyles.titleContainer}>
                        <LinearGradient colors={colors.gradients.primary}
                        style={settingsStyles.iconContainer}>
                            <Ionicons name="settings" size={28} color="white" />
                        </LinearGradient>
                        <Text style={settingsStyles.title}>Ayarlar</Text>
                    </View>
                </View>

                <ScrollView
                    style={settingsStyles.scrollView}
                    contentContainerStyle={settingsStyles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* İstatistikler */}
                    <ProgressStats/>
                    {/* Tercihler */}
                    <Tercihler/>
                    {/* Tehlike */}
                    <Tehlike/>
                </ScrollView>

            </SafeAreaView>
        </LinearGradient>
    )
}
export default Settings
