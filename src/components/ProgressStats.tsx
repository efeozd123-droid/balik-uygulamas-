import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import {agirlikYaz} from "@/utils/av";

const ProgressStats = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const avlar = useQuery(api.avlar.getAvlar);
    const toplamAv = avlar ? avlar.length : 0;
    const toplamAgirlik = avlar ? avlar.reduce((toplam, av) => toplam + av.agirlik, 0) : 0;
    const serbestSayisi = avlar ? avlar.filter((av) => av.serbestBirakildi).length : 0;
    // En ağır balığı bul
    const enAgir = avlar && avlar.length > 0
        ? avlar.reduce((enBuyuk, av) => (av.agirlik > enBuyuk.agirlik ? av : enBuyuk))
        : null;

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
        <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}
        >
            <Text style={settingsStyles.sectionTitle}>İstatistikler</Text>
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
                        <View>
                            <Text style={settingsStyles.statNumber}>{istatistik.deger}</Text>
                            <Text style={settingsStyles.statLabel}>{istatistik.etiket}</Text>
                        </View>
                    </LinearGradient>
                ))}
            </View>
        </LinearGradient>
    )
}
export default ProgressStats
