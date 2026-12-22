import {Text} from 'react-native'
import React, {ReactNode} from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";

// Sayfalardaki başlıklı kart
const Bolum = ({baslik, children} : {baslik : string; children : ReactNode}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>{baslik}</Text>
            {children}
        </LinearGradient>
    )
}
export default Bolum
