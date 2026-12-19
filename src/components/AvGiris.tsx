import {View, Alert, TextInput, Pressable} from 'react-native'
import React, {useState} from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {useMutation} from "convex/react";
import {api} from "../../convex/_generated/api";
import Ionicons from "@react-native-vector-icons/ionicons";
import {LinearGradient} from "expo-linear-gradient";
import {agirlikCevir} from "@/utils/av";

const AvGiris = () => {

    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const avEkle = useMutation(api.avlar.avEkle);

    const [balikTuru, setBalikTuru] = useState("");
    const [agirlik, setAgirlik] = useState("");
    const [yer, setYer] = useState("");
    const [notlar, setNotlar] = useState("");

    // Zorunlu alanlar dolu mu?
    const formDolu = balikTuru.trim() !== "" && agirlik.trim() !== "" && yer.trim() !== "";

    const handleAvEkle = async () => {
        if(!formDolu) return;

        const agirlikSayi = agirlikCevir(agirlik);
        if(agirlikSayi === null){
            Alert.alert("HATA","Ağırlık 0'dan büyük bir sayı olmalı! (Örn: 2,5)");
            return;
        }

        try {
            await avEkle({
                balikTuru : balikTuru.trim(),
                agirlik : agirlikSayi,
                yer : yer.trim(),
                notlar : notlar.trim() || undefined,
            });
            setBalikTuru("");
            setAgirlik("");
            setYer("");
            setNotlar("");
        }catch (error) {
            console.log("Av eklenirken hata oluştu",error);
            Alert.alert("HATA","Av Eklenemedi!");
        }
    }

    return (
        <View style={homeStyles.inputSection}>
            {/* Balık türü */}
            <TextInput
                style={homeStyles.input}
                placeholder="Balık türü (Örn: Levrek)"
                placeholderTextColor={colors.textMuted}
                value={balikTuru}
                onChangeText={setBalikTuru}
            />
            {/* Ağırlık ve yer */}
            <View style={homeStyles.inputRow}>
                <TextInput
                    style={homeStyles.input}
                    placeholder="Ağırlık (kg)"
                    placeholderTextColor={colors.textMuted}
                    value={agirlik}
                    onChangeText={setAgirlik}
                    keyboardType="decimal-pad"
                />
                <TextInput
                    style={[homeStyles.input, homeStyles.inputWide]}
                    placeholder="Yer (Örn: Boğaz)"
                    placeholderTextColor={colors.textMuted}
                    value={yer}
                    onChangeText={setYer}
                />
            </View>
            {/* Not ve ekle butonu */}
            <View style={homeStyles.inputRow}>
                <TextInput
                    style={homeStyles.input}
                    placeholder="Not (isteğe bağlı)"
                    placeholderTextColor={colors.textMuted}
                    value={notlar}
                    onChangeText={setNotlar}
                    onSubmitEditing={handleAvEkle}
                    returnKeyType="done"
                />
                <Pressable
                    onPress={handleAvEkle}
                    disabled={!formDolu}
                >
                    <LinearGradient
                        colors={formDolu ? colors.gradients.primary : colors.gradients.muted}
                        style={[homeStyles.addButton, !formDolu && homeStyles.addButtonDisabled]}
                    >
                        <Ionicons name="add" size={26} color="#fff" />
                    </LinearGradient>
                </Pressable>
            </View>
        </View>
    )
}
export default AvGiris
