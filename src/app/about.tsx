import {View, Text} from 'react-native'
import React from 'react'
import {useRouter} from "expo-router";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Bolum from "@/components/Bolum";
import SayfaDuzeni from "@/components/SayfaDuzeni";

type Madde = {ikon : IoniconsIconName; metin : string};

const OZELLIKLER : Madde[] = [
    {ikon : "add-circle-outline", metin : "Tür, ağırlık, boy, yer, yem, tarih ve notla av kaydı ekleme"},
    {ikon : "camera-outline", metin : "Ava kameradan veya galeriden fotoğraf ekleme"},
    {ikon : "search-outline", metin : "Avlarda arama, sıralama ve filtreleme"},
    {ikon : "water-outline", metin : "Denize geri bırakılan balıkları işaretleme"},
    {ikon : "stats-chart-outline", metin : "Aylık grafik, tür rekorları, en verimli yer ve yemler"},
    {ikon : "partly-sunny-outline", metin : "Şehre göre hava durumu ve 3 günlük tahmin"},
    {ikon : "chatbubbles-outline", metin : "Balıkçı dayılardan İzmir Körfezi'nin bölgelerine göre balık, yem ve takım bilgisi"},
    {ikon : "moon-outline", metin : "Kaydedilen karanlık mod tercihi"},
];

const TEKNOLOJILER : Madde[] = [
    {ikon : "logo-react", metin : "React Native + Expo Router"},
    {ikon : "code-slash", metin : "TypeScript"},
    {ikon : "server-outline", metin : "Convex veritabanı ve dosya deposu"},
    {ikon : "cloud-outline", metin : "Open-Meteo hava durumu servisi"},
    {ikon : "phone-portrait-outline", metin : "AsyncStorage ile tema ve şehir tercihi"},
];

const About = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const router = useRouter();
    // Sayfa doğrudan açıldıysa geri gidecek yer yoktur, ana sayfaya dön
    const handleGeri = () => router.canGoBack() ? router.back() : router.replace("/");

    const maddeListesi = (maddeler : Madde[]) => maddeler.map(({ikon, metin}) => (
        <View key={metin} style={settingsStyles.infoRow}>
            <Ionicons name={ikon} size={22} color={colors.primary}/>
            <Text style={settingsStyles.infoText}>{metin}</Text>
        </View>
    ));

    return (
        <SayfaDuzeni baslik="Hakkında" ikon="information-circle" onGeri={handleGeri}>
            <Bolum baslik="Balık Avı Günlüğü 🎣">
                <Text style={settingsStyles.paragraph}>
                    Tuttuğun balıkları kaydedip takip edebileceğin bir av günlüğü.
                    Bütün kayıtlar Convex veritabanında saklanır, bu yüzden uygulamayı
                    kapatıp açsan da avların kaybolmaz.
                </Text>
            </Bolum>
            <Bolum baslik="Özellikler">{maddeListesi(OZELLIKLER)}</Bolum>
            <Bolum baslik="Kullanılan Teknolojiler">{maddeListesi(TEKNOLOJILER)}</Bolum>
        </SayfaDuzeni>
    )
}
export default About
