import {ActivityIndicator, Linking, Pressable, Text, TextInput, View} from 'react-native'
import React, {useState} from 'react'
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import useHavaDurumu from "@/hooks/useHavaDurumu";
import {createSettingsStyles} from "@/styles/settings.styles";
import HavaKartlari from "@/components/HavaKartlari";
import SayfaDuzeni from "@/components/SayfaDuzeni";

const Weather = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const {hava, hata, yukleniyor, sehirAra} = useHavaDurumu();
    const [aranan, setAranan] = useState("");

    const handleAra = () => {
        if(aranan.trim()) sehirAra(aranan.trim());
    };

    return (
        <SayfaDuzeni baslik="Hava Durumu" ikon="partly-sunny">
            {/* Şehir arama */}
            <View style={settingsStyles.citySearch}>
                <TextInput
                    style={settingsStyles.cityInput}
                    placeholder="Şehir yaz (Örn: İzmir)"
                    placeholderTextColor={colors.textMuted}
                    value={aranan}
                    onChangeText={setAranan}
                    onSubmitEditing={handleAra}
                    returnKeyType="search"
                    accessibilityLabel="Şehir ara"
                />
                <Pressable onPress={handleAra} accessibilityRole="button" accessibilityLabel="Hava durumunu getir">
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyles.cityButton}>
                        <Ionicons name="search" size={22} color="#fff"/>
                    </LinearGradient>
                </Pressable>
            </View>

            {hata && (
                <View style={[settingsStyles.notice, {borderColor : colors.danger}]}>
                    <Ionicons name="alert-circle" size={22} color={colors.danger}/>
                    <Text style={settingsStyles.infoText}>{hata}</Text>
                </View>
            )}
            {yukleniyor
                ? <ActivityIndicator size="large" color={colors.primary}/>
                : hava && <HavaKartlari hava={hava}/>}

            <Pressable onPress={() => Linking.openURL("https://open-meteo.com")} accessibilityRole="link">
                <Text style={settingsStyles.sourceText}>Hava durumu verisi: Open-Meteo.com</Text>
            </Pressable>
        </SayfaDuzeni>
    )
}
export default Weather
