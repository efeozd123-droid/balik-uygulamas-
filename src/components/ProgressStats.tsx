import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import Bolum from "@/components/Bolum";
import {agirlikYaz, Av} from "@/utils/av";
import {ozetHesapla} from "@/utils/istatistik";

const ProgressStats = ({avlar} : {avlar : Av[]}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const {toplamAv, toplamAgirlik, serbestSayisi, enAgir} = ozetHesapla(avlar);

    const istatistikler : {
        ikon : IoniconsIconName;
        deger : string;
        etiket : string;
        renk : string;
        gradient : [string, string];
    }[] = [
        {
            ikon : "fish",
            deger : String(toplamAv),
            etiket : "Toplam Av",
            renk : colors.primary,
            gradient : colors.gradients.primary,
        },
        {
            ikon : "barbell",
            deger : agirlikYaz(toplamAgirlik),
            etiket : "Toplam Ağırlık",
            renk : colors.warning,
            gradient : colors.gradients.warning,
        },
        {
            ikon : "trophy",
            deger : enAgir ? agirlikYaz(enAgir.agirlik) : "-",
            etiket : enAgir ? `En Ağır Balık (${enAgir.balikTuru})` : "En Ağır Balık",
            renk : colors.danger,
            gradient : colors.gradients.danger,
        },
        {
            ikon : "water",
            deger : String(serbestSayisi),
            etiket : "Denize Geri Bırakılan",
            renk : colors.success,
            gradient : colors.gradients.success,
        },
    ];

    return (
        <Bolum baslik="Özet">
            <View style={settingsStyles.statsContainer}>
                {istatistikler.map((istatistik) => (
                    <LinearGradient
                        key={istatistik.etiket}
                        colors={colors.gradients.background}
                        style={[settingsStyles.statCard,{borderLeftColor:istatistik.renk}]}
                    >
                        <View style={settingsStyles.statIconContainer}>
                            <LinearGradient
                                colors={istatistik.gradient}
                                style={settingsStyles.statIcon}
                            >
                                <Ionicons name={istatistik.ikon} size={20} color="#fff" />
                            </LinearGradient>
                        </View>
                        <View style={settingsStyles.statText}>
                            <Text style={settingsStyles.statNumber}>{istatistik.deger}</Text>
                            <Text style={settingsStyles.statLabel}>{istatistik.etiket}</Text>
                        </View>
                    </LinearGradient>
                ))}
            </View>
        </Bolum>
    )
}
export default ProgressStats
