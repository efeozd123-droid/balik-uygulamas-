import {Text, View} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Bolum from "@/components/Bolum";
import {agirlikYaz} from "@/utils/av";
import {Grup} from "@/utils/istatistik";

const EN_FAZLA_SATIR = 5;

interface Props {
    baslik : string;
    gruplar : Grup[];
    degerYaz : (grup : Grup) => string; // Satırın sağında ne yazacağı
}

// Türleri, yerleri veya yemleri sıralı liste olarak gösterir
const GrupListesi = ({baslik, gruplar, degerYaz} : Props) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    if(gruplar.length === 0) return null;
    return (
        <Bolum baslik={baslik}>
            {gruplar.slice(0, EN_FAZLA_SATIR).map((grup) => (
                <View key={grup.ad} style={settingsStyles.listRow}>
                    <View style={settingsStyles.listText}>
                        <Text style={settingsStyles.listTitle}>{grup.ad}</Text>
                        <Text style={settingsStyles.listSubtitle}>
                            {grup.adet} av · toplam {agirlikYaz(grup.toplamAgirlik)}
                        </Text>
                    </View>
                    <Text style={settingsStyles.listValue}>{degerYaz(grup)}</Text>
                </View>
            ))}
        </Bolum>
    )
}
export default GrupListesi
