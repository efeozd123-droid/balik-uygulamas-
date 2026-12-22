import {Pressable, Text, View} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {Dayi, DAYILAR} from "@/utils/dayilar";

interface Props {
    secili : Dayi;
    onSec : (dayi : Dayi) => void;
}

const DayiSecici = ({secili, onSec} : Props) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <View style={settingsStyles.dayiGrid}>
            {DAYILAR.map((dayi) => (
                <Pressable
                    key={dayi.ad}
                    style={[settingsStyles.dayiCard, dayi === secili && settingsStyles.dayiCardActive]}
                    onPress={() => onSec(dayi)}
                    accessibilityRole="button"
                    accessibilityLabel={`${dayi.bolge}, ${dayi.ad}${dayi.avYasak ? ", av yasak" : ""}`}
                    accessibilityState={{selected : dayi === secili}}
                >
                    <Text style={settingsStyles.dayiFace}>{dayi.yuz}</Text>
                    <Text style={settingsStyles.listTitle}>{dayi.bolge}</Text>
                    <Text style={settingsStyles.listSubtitle}>{dayi.ad}</Text>
                    {dayi.avYasak && <Text style={settingsStyles.dayiBan}>Av yasak</Text>}
                </Pressable>
            ))}
        </View>
    )
}
export default DayiSecici
