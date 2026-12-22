import {Text, View} from 'react-native'
import React from 'react'
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Bolum from "@/components/Bolum";
import KonusmaBalonu from "@/components/KonusmaBalonu";
import {AvBilgisi, Dayi} from "@/utils/dayilar";

const SATIRLAR : {alan : keyof AvBilgisi; baslik : string; ikon : IoniconsIconName}[] = [
    {alan : "balik", baslik : "Balık", ikon : "fish-outline"},
    {alan : "yem", baslik : "Yem", ikon : "bug-outline"},
    {alan : "takim", baslik : "Takım", ikon : "construct-outline"},
    {alan : "zaman", baslik : "Zaman", ikon : "time-outline"},
];

// Seçilen dayının sözü, bölgesinin uyarısı ve av bilgileri
const DayiBilgisi = ({dayi} : {dayi : Dayi}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const uyariRengi = dayi.avYasak ? colors.danger : colors.warning;
    return (
        <Bolum baslik={`${dayi.yuz} ${dayi.ad} diyor ki`}>
            <KonusmaBalonu metin={dayi.soz}/>
            <View style={[settingsStyles.notice, {borderColor : uyariRengi}]}>
                <Ionicons name={dayi.avYasak ? "close-circle" : "warning"} size={22} color={uyariRengi}/>
                <Text style={settingsStyles.infoText}>{dayi.uyari}</Text>
            </View>
            {SATIRLAR.map(({alan, baslik, ikon}) => (
                <View key={alan} style={settingsStyles.listRow}>
                    <Ionicons name={ikon} size={24} color={colors.primary}/>
                    <View style={settingsStyles.listText}>
                        <Text style={settingsStyles.listSubtitle}>{baslik}</Text>
                        <Text style={settingsStyles.listTitle}>{dayi.bilgi[alan]}</Text>
                    </View>
                </View>
            ))}
        </Bolum>
    )
}
export default DayiBilgisi
