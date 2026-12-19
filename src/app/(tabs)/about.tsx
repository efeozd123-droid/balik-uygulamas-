import {View, Text, ScrollView} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";

const OZELLIKLER : {ikon : IoniconsIconName; metin : string}[] = [
    {ikon : "add-circle-outline", metin : "Tür, ağırlık, yer ve notla av kaydı ekleme"},
    {ikon : "create-outline", metin : "Kayıtları düzenleme ve silme"},
    {ikon : "water-outline", metin : "Denize geri bırakılan balıkları işaretleme"},
    {ikon : "stats-chart-outline", metin : "Toplam av, toplam ağırlık ve en ağır balık istatistikleri"},
    {ikon : "moon-outline", metin : "Kaydedilen karanlık mod tercihi"},
];

const TEKNOLOJILER : {ikon : IoniconsIconName; metin : string}[] = [
    {ikon : "logo-react", metin : "React Native + Expo Router"},
    {ikon : "code-slash", metin : "TypeScript"},
    {ikon : "server-outline", metin : "Convex veritabanı (useQuery / useMutation)"},
    {ikon : "phone-portrait-outline", metin : "AsyncStorage ile tema tercihi"},
];

const About = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    return (
        <LinearGradient
            colors={colors.gradients.background}
            style={settingsStyles.container}>
            <SafeAreaView style={settingsStyles.safeArea}>
                {/* HEADER */}
                <View style={settingsStyles.header}>
                    <View style={settingsStyles.titleContainer}>
                        <LinearGradient colors={colors.gradients.primary}
                                        style={settingsStyles.iconContainer}>
                            <Ionicons name="information-circle" size={28} color="white" />
                        </LinearGradient>
                        <Text style={settingsStyles.title}>Hakkında</Text>
                    </View>
                </View>

                <ScrollView
                    style={settingsStyles.scrollView}
                    contentContainerStyle={settingsStyles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Uygulama */}
                    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
                        <Text style={settingsStyles.sectionTitle}>Balık Avı Günlüğü 🎣</Text>
                        <Text style={settingsStyles.paragraph}>
                            Tuttuğun balıkları kaydedip takip edebileceğin bir av günlüğü.
                            Bütün kayıtlar Convex veritabanında saklanır, bu yüzden uygulamayı
                            kapatıp açsan da avların kaybolmaz.
                        </Text>
                    </LinearGradient>

                    {/* Özellikler */}
                    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
                        <Text style={settingsStyles.sectionTitle}>Özellikler</Text>
                        {OZELLIKLER.map((ozellik) => (
                            <View key={ozellik.metin} style={settingsStyles.infoRow}>
                                <Ionicons name={ozellik.ikon} size={22} color={colors.primary}/>
                                <Text style={settingsStyles.infoText}>{ozellik.metin}</Text>
                            </View>
                        ))}
                    </LinearGradient>

                    {/* Teknolojiler */}
                    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
                        <Text style={settingsStyles.sectionTitle}>Kullanılan Teknolojiler</Text>
                        {TEKNOLOJILER.map((teknoloji) => (
                            <View key={teknoloji.metin} style={settingsStyles.infoRow}>
                                <Ionicons name={teknoloji.ikon} size={22} color={colors.primary}/>
                                <Text style={settingsStyles.infoText}>{teknoloji.metin}</Text>
                            </View>
                        ))}
                    </LinearGradient>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default About
