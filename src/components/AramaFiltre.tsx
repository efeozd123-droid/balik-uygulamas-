import {Pressable, ScrollView, Text, TextInput, View} from 'react-native'
import React from 'react'
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {Filtre, Siralama} from "@/utils/filtre";

interface Props {
    filtre : Filtre;
    onDegistir : (filtre : Filtre) => void;
}

const SIRALAMA_SECENEKLERI : {deger : Siralama; metin : string}[] = [
    {deger : "yeni", metin : "En yeni"},
    {deger : "eski", metin : "En eski"},
    {deger : "agir", metin : "En ağır"},
];

const AramaFiltre = ({filtre, onDegistir} : Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    const secenekDugmesi = (metin : string, secili : boolean, islem : () => void) => (
        <Pressable
            key={metin}
            onPress={islem}
            style={[homeStyles.chip, secili && homeStyles.chipActive]}
            accessibilityRole="button"
            accessibilityState={{selected : secili}}
        >
            <Text style={[homeStyles.chipText, secili && homeStyles.chipTextActive]}>{metin}</Text>
        </Pressable>
    );

    return (
        <View style={homeStyles.filterSection}>
            {/* Arama kutusu */}
            <View style={homeStyles.searchBox}>
                <Ionicons name="search" size={20} color={colors.textMuted}/>
                <TextInput
                    style={homeStyles.searchInput}
                    placeholder="Tür, yer veya yem ara"
                    placeholderTextColor={colors.textMuted}
                    value={filtre.arama}
                    onChangeText={(arama) => onDegistir({...filtre, arama})}
                    returnKeyType="search"
                    accessibilityLabel="Av ara"
                />
                {filtre.arama !== "" && (
                    <Pressable
                        onPress={() => onDegistir({...filtre, arama : ""})}
                        hitSlop={12}
                        accessibilityRole="button"
                        accessibilityLabel="Aramayı temizle"
                    >
                        <Ionicons name="close-circle" size={20} color={colors.textMuted}/>
                    </Pressable>
                )}
            </View>
            {/* Sıralama ve geri bırakılanlar */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={homeStyles.chipRow}
                keyboardShouldPersistTaps="handled"
            >
                {SIRALAMA_SECENEKLERI.map(({deger, metin}) =>
                    secenekDugmesi(metin, filtre.siralama === deger, () => onDegistir({...filtre, siralama : deger}))
                )}
                {secenekDugmesi("Geri bırakılanlar", filtre.sadeceSerbest,
                    () => onDegistir({...filtre, sadeceSerbest : !filtre.sadeceSerbest}))}
            </ScrollView>
        </View>
    )
}
export default AramaFiltre
