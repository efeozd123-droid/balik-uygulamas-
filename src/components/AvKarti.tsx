import {Pressable, Text, View} from 'react-native'
import React from 'react'
import {Image} from "expo-image";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {agirlikYaz, Av, boyYaz, tarihYaz} from "@/utils/av";

interface Props {
    av : Av;
    onFotografAc : (url : string) => void;
    onSerbestDegistir : () => void;
    onDuzenle : () => void;
    onSil : () => void;
}

const AvKarti = ({av, onFotografAc, onSerbestDegistir, onDuzenle, onSil} : Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const {fotografUrl} = av;

    // Boş olan bilgiler kartta gösterilmez
    const detaylar : {ikon : IoniconsIconName; metin : string | undefined}[] = [
        {ikon : "location-outline", metin : av.yer},
        {ikon : "calendar-outline", metin : tarihYaz(av.tarih)},
        {ikon : "resize-outline", metin : av.boy ? boyYaz(av.boy) : undefined},
        {ikon : "bug-outline", metin : av.yem},
    ];

    const islemler : {ikon : IoniconsIconName; etiket : string; renk : [string, string]; islem : () => void}[] = [
        {
            ikon : "water",
            etiket : av.serbestBirakildi ? "Geri bırakıldı işaretini kaldır" : "Geri bırakıldı olarak işaretle",
            renk : av.serbestBirakildi ? colors.gradients.success : colors.gradients.muted,
            islem : onSerbestDegistir,
        },
        {ikon : "pencil", etiket : "Düzenle", renk : colors.gradients.warning, islem : onDuzenle},
        {ikon : "trash", etiket : "Sil", renk : colors.gradients.danger, islem : onSil},
    ];

    return (
        <LinearGradient
            colors={colors.gradients.surface}
            style={homeStyles.avItem}
            start={{x:0,y:0}}
            end={{x:1,y:1}}
        >
            {/* Fotoğraf */}
            {fotografUrl ? (
                <Pressable
                    onPress={() => onFotografAc(fotografUrl)}
                    accessibilityRole="imagebutton"
                    accessibilityLabel={`${av.balikTuru} fotoğrafını büyüt`}
                >
                    <Image source={{uri : fotografUrl}} style={homeStyles.avPhoto} contentFit="cover"/>
                </Pressable>
            ) : (
                <LinearGradient colors={colors.gradients.empty} style={homeStyles.avPhoto}>
                    <Ionicons name="fish-outline" size={36} color={colors.primary}/>
                </LinearGradient>
            )}

            <View style={homeStyles.avTextContainer}>
                {/* Balık türü ve ağırlık */}
                <View style={homeStyles.avTitleRow}>
                    <Text style={homeStyles.avTitle}>{av.balikTuru}</Text>
                    <Text style={homeStyles.avWeight}>{agirlikYaz(av.agirlik)}</Text>
                </View>
                {/* Yer, tarih, boy ve yem */}
                {detaylar.map(({ikon, metin}) => metin ? (
                    <View key={ikon} style={homeStyles.avDetailRow}>
                        <Ionicons name={ikon} size={16} color={colors.textMuted}/>
                        <Text style={homeStyles.avDetailText}>{metin}</Text>
                    </View>
                ) : null)}
                {av.notlar ? <Text style={homeStyles.avNote}>“{av.notlar}”</Text> : null}
                {av.serbestBirakildi && (
                    <View style={homeStyles.badge}>
                        <Text style={homeStyles.badgeText}>Denize geri bırakıldı</Text>
                    </View>
                )}
                {/* Geri bırak, düzenle ve sil butonları */}
                <View style={homeStyles.avActions}>
                    {islemler.map(({ikon, etiket, renk, islem}) => (
                        <Pressable key={ikon} onPress={islem} accessibilityRole="button" accessibilityLabel={etiket}>
                            <LinearGradient colors={renk} style={homeStyles.actionButton}>
                                <Ionicons name={ikon} size={16} color="#fff"/>
                            </LinearGradient>
                        </Pressable>
                    ))}
                </View>
            </View>
        </LinearGradient>
    )
}
export default AvKarti
