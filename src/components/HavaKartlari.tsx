import {Text, View} from 'react-native'
import React from 'react'
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Bolum from "@/components/Bolum";
import {avUygunlugu, AvUygunlugu, havaAciklamasi, HavaDurumu} from "@/utils/hava";

const UYGUNLUK_IKONLARI : Record<AvUygunlugu["seviye"], IoniconsIconName> = {
    success : "checkmark-circle",
    warning : "warning",
    danger : "close-circle",
};

// Şu anki hava, av notu ve 3 günlük tahmin
const HavaKartlari = ({hava} : {hava : HavaDurumu}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const simdi = havaAciklamasi(hava.kod);
    const uygunluk = avUygunlugu(hava.ruzgar, hava.kod);

    return (
        <>
            <Bolum baslik={hava.sehir}>
                <View style={settingsStyles.weatherNow}>
                    <Ionicons name={simdi.ikon} size={64} color={colors.primary}/>
                    <View style={settingsStyles.listText}>
                        <Text style={settingsStyles.temperature}>{hava.sicaklik}°C</Text>
                        <Text style={settingsStyles.listTitle}>{simdi.metin}</Text>
                        <Text style={settingsStyles.listSubtitle}>
                            Rüzgâr {hava.ruzgar} km/s · Nem %{hava.nem}
                        </Text>
                    </View>
                </View>
                <View style={[settingsStyles.notice, {borderColor : colors[uygunluk.seviye]}]}>
                    <Ionicons name={UYGUNLUK_IKONLARI[uygunluk.seviye]} size={22} color={colors[uygunluk.seviye]}/>
                    <Text style={settingsStyles.infoText}>{uygunluk.metin}</Text>
                </View>
            </Bolum>

            <Bolum baslik="3 Günlük Tahmin">
                {hava.gunler.map((gun) => {
                    const {metin, ikon} = havaAciklamasi(gun.kod);
                    return (
                        <View key={gun.tarih} style={settingsStyles.listRow}>
                            <Ionicons name={ikon} size={28} color={colors.primary}/>
                            <View style={settingsStyles.listText}>
                                <Text style={settingsStyles.listTitle}>{gun.gun}</Text>
                                <Text style={settingsStyles.listSubtitle}>{metin} · rüzgâr {gun.ruzgar} km/s</Text>
                            </View>
                            <Text style={settingsStyles.listValue}>{gun.enYuksek}° / {gun.enDusuk}°</Text>
                        </View>
                    );
                })}
            </Bolum>
        </>
    )
}
export default HavaKartlari
