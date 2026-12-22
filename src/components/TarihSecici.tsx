import {Platform, Pressable, Text, View} from 'react-native'
import React, {useState} from 'react'
import DateTimePicker from "@react-native-community/datetimepicker";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import {tarihYaz} from "@/utils/av";

export interface TarihSeciciProps {
    tarih : number;
    onDegistir : (tarih : number) => void;
}

// Telefonun kendi takvimini açar (web için TarihSecici.web.tsx kullanılır)
const TarihSecici = ({tarih, onDegistir} : TarihSeciciProps) => {
    const {colors, isDarkMode} = useTheme();
    const formStyles = createFormStyles(colors);
    const [acik, setAcik] = useState(false);

    return (
        <View>
            <Pressable
                style={formStyles.dateButton}
                onPress={() => setAcik(!acik)}
                accessibilityRole="button"
                accessibilityLabel={`Av tarihi ${tarihYaz(tarih)}, değiştir`}
            >
                <Ionicons name="calendar-outline" size={20} color={colors.primary}/>
                <Text style={formStyles.dateText}>{tarihYaz(tarih)}</Text>
            </Pressable>
            {acik && (
                <DateTimePicker
                    value={new Date(tarih)}
                    mode="date"
                    maximumDate={new Date()}
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    themeVariant={isDarkMode ? "dark" : "light"}
                    onValueChange={(_olay, secilen) => {
                        // Android'de takvim ayrı pencerede açılır, seçince kapanır
                        if(Platform.OS === "android") setAcik(false);
                        onDegistir(secilen.getTime());
                    }}
                    onDismiss={() => setAcik(false)}
                />
            )}
        </View>
    )
}
export default TarihSecici
