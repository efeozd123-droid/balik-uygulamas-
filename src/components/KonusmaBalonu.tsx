import {Text, View} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";

// Dayının sözünü konuşma balonu içinde gösterir
const KonusmaBalonu = ({metin} : {metin : string}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <View style={settingsStyles.bubble}>
            <Text style={settingsStyles.bubbleText}>“{metin}”</Text>
        </View>
    )
}
export default KonusmaBalonu
