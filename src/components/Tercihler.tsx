import {View, Text, Switch} from 'react-native'
import React from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

const Tercihler = () => {
    const {colors, isDarkMode, toggleDarkMode} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    return (
        <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}
        >
            <Text style={settingsStyles.sectionTitle}>Tercihler</Text>

            {/* Karanlık Mod */}
            <View style={[settingsStyles.settingItem,{borderBottomWidth:0}]}>
                <View style={settingsStyles.settingLeft}>
                    <LinearGradient
                        colors={colors.gradients.primary}
                        style={settingsStyles.settingIcon}
                    >
                        <Ionicons name={isDarkMode ? "moon" : "sunny"} size={18} color="#fff" />
                    </LinearGradient>
                    <Text style={settingsStyles.settingText}>Karanlık Mod</Text>
                </View>
                <Switch
                    value={isDarkMode}
                    onValueChange={toggleDarkMode}
                    thumbColor={"#fff"}
                    trackColor={{false:colors.border,true:colors.primary}}
                />
            </View>
        </LinearGradient>
    )
}
export default Tercihler
