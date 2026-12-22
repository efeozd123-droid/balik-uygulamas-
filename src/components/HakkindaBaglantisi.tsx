import {Pressable, Text, View} from 'react-native'
import React from 'react'
import {useRouter} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Bolum from "@/components/Bolum";

// Ayarlar sayfasından Hakkında sayfasını açar
const HakkindaBaglantisi = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const router = useRouter();
    return (
        <Bolum baslik="Uygulama">
            <Pressable
                style={[settingsStyles.actionButton,{borderBottomWidth:0}]}
                onPress={() => router.push("/about")}
                accessibilityRole="button"
            >
                <View style={settingsStyles.actionLeft}>
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyles.actionIcon}>
                        <Ionicons name="information-circle" size={18} color="#fff"/>
                    </LinearGradient>
                    <Text style={settingsStyles.actionText}>Hakkında</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted}/>
            </Pressable>
        </Bolum>
    )
}
export default HakkindaBaglantisi
