import {View, Text, Pressable, Alert} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {api} from "../../convex/_generated/api";
import {useMutation} from "convex/react";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";

const Tehlike = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const avlariTemizle = useMutation(api.avlar.avlariTemizle);

    const handleReset = () => {
        Alert.alert(
            "Günlüğü Sıfırla",
            "⚠️ Tüm av kayıtları kalıcı olarak silinecek! Bu işlem geri alınamaz!",
            [
                {text:"İptal",style:"cancel"},
                {
                    text:"Hepsini Sil",
                    style:"destructive",
                    onPress: async () => {
                        try {
                            const sonuc = await avlariTemizle();
                            Alert.alert(
                                "Günlük Sıfırlandı",
                                `${sonuc.deleteCount} av kaydı silindi.`
                            )
                        }catch (e) {
                            console.log("Sıfırlama hatası",e);
                            Alert.alert("Sıfırlama Hatası","Av kayıtları silinirken hata oluştu");
                        }
                    }
                }
            ]
        )
    }

    return (
        <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}
        >
            <Text style={settingsStyles.sectionTitleDanger}>Tehlikeli Bölge</Text>
            <Pressable
                style={[settingsStyles.actionButton,{borderBottomWidth:0}]}
                onPress={handleReset}
            >
                <View style={settingsStyles.actionLeft}>
                    <LinearGradient colors={colors.gradients.danger}
                                    style={settingsStyles.actionIcon}>
                        <Ionicons name="trash" size={18} color="#fff"/>
                    </LinearGradient>
                    <Text style={settingsStyles.actionTextDanger}>Tüm Avları Sil</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted}/>
            </Pressable>
        </LinearGradient>
    )
}
export default Tehlike
