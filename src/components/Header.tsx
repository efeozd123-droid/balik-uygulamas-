import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import {agirlikYaz} from "@/utils/av";

const Header = () => {

    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const avlar = useQuery(api.avlar.getAvlar);

    const toplamAv = avlar ? avlar.length : 0;
    const toplamAgirlik = avlar ? avlar.reduce((toplam, av) => toplam + av.agirlik, 0) : 0;
    const serbestSayisi = avlar ? avlar.filter((av) => av.serbestBirakildi).length : 0;
    const yuzde = toplamAv > 0 ? (serbestSayisi / toplamAv) * 100 : 0;

    return (
        <View style={homeStyles.header}>

            {/* Başlık */}
            <View style={homeStyles.titleContainer}>
                <LinearGradient
                    colors={colors.gradients.primary}
                    style={homeStyles.iconContainer}
                >
                    <Ionicons name="fish" size={28} color="#fff" />
                </LinearGradient>
                <View style={homeStyles.titleTextContainer}>
                    <Text style={homeStyles.title}>Av Günlüğü 🎣</Text>
                    <Text style={homeStyles.subtitle}>
                        {toplamAv} av · toplam {agirlikYaz(toplamAgirlik)}
                    </Text>
                </View>
            </View>

            {/* Serbest bırakma oranı */}
            {toplamAv > 0 && (
                <View style={homeStyles.progressContainer}>
                    <Text style={homeStyles.progressLabel}>Denize geri bırakılanlar</Text>
                    <View style={homeStyles.progressBarContainer}>
                        <View style={homeStyles.progressBar}>
                            <LinearGradient
                                colors={colors.gradients.success}
                                style={[homeStyles.progressFill, {width : `${yuzde}%`}]}
                            />
                        </View>
                        <Text style={homeStyles.progressText}>
                            {Math.round(yuzde)}%
                        </Text>
                    </View>
                </View>
            )}

        </View>
    )
}
export default Header
