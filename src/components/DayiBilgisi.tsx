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

// Seçilen dayının sözü, bölgesinin av bilgileri ve uyarısı
const DayiBilgisi = ({dayi} : {dayi : Dayi}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const {bilgi} = dayi;
    const uyariRengi = bilgi ? colors.warning : colors.danger;
    return (
        <Bolum baslik={`${dayi.yuz} ${dayi.ad} diyor ki`}>
            <KonusmaBalonu metin={dayi.soz}/>
            {bilgi && SATIRLAR.map(({alan, baslik, ikon}) => (
                <View key={alan} style={settingsStyles.listRow}>
                    <Ionicons name={ikon} size={24} color={colors.primary}/>
                    <View style={settingsStyles.listText}>
                        <Text style={settingsStyles.listSubtitle}>{baslik}</Text>
                        <Text style={settingsStyles.listTitle}>{bilgi[alan]}</Text>
                    </View>
                </View>
            ))}
            <View style={[settingsStyles.notice, {borderColor : uyariRengi}]}>
                <Ionicons name={bilgi ? "warning" : "close-circle"} size={22} color={uyariRengi}/>
                <Text style={settingsStyles.infoText}>{dayi.uyari}</Text>
            </View>
        </Bolum>
    )
}
export default DayiBilgisi
