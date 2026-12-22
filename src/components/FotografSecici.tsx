import {Pressable, Text, View} from 'react-native'
import React from 'react'
import {Image} from "expo-image";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import {FotografKaynagi} from "@/utils/foto";

interface Props {
    uri : string | undefined;
    onEkle : (kaynak : FotografKaynagi) => void;
    onKaldir : () => void;
}

const SECENEKLER : {kaynak : FotografKaynagi; ikon : IoniconsIconName; metin : string}[] = [
    {kaynak : "kamera", ikon : "camera-outline", metin : "Fotoğraf Çek"},
    {kaynak : "galeri", ikon : "images-outline", metin : "Galeriden Seç"},
];

const FotografSecici = ({uri, onEkle, onKaldir} : Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);
    return (
        <View style={formStyles.photoArea}>
            {uri !== undefined && (
                <View>
                    <Image source={{uri}} style={formStyles.photoPreview} contentFit="cover"/>
                    <Pressable
                        style={formStyles.photoRemove}
                        onPress={onKaldir}
                        accessibilityRole="button"
                        accessibilityLabel="Fotoğrafı kaldır"
                    >
                        <Ionicons name="close" size={20} color="#fff"/>
                    </Pressable>
                </View>
            )}
            <View style={formStyles.row}>
                {SECENEKLER.map(({kaynak, ikon, metin}) => (
                    <Pressable
                        key={kaynak}
                        style={formStyles.photoButton}
                        onPress={() => onEkle(kaynak)}
                        accessibilityRole="button"
                    >
                        <Ionicons name={ikon} size={20} color={colors.primary}/>
                        <Text style={formStyles.photoButtonText}>{metin}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}
export default FotografSecici
