import {Text, View} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {AylikAv} from "@/utils/istatistik";

const GRAFIK_YUKSEKLIGI = 140;

// Son ayların av sayısını gösteren çubuk grafik
const AylikGrafik = ({aylar} : {aylar : AylikAv[]}) => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const enCok = Math.max(1, ...aylar.map((ay) => ay.adet));
    return (
        <View>
            <View style={settingsStyles.chart}>
                {aylar.map(({anahtar, ay, adet}) => (
                    <View key={anahtar} style={settingsStyles.chartColumn} accessible accessibilityLabel={`${ay}: ${adet} av`}>
                        <Text style={settingsStyles.chartValue}>{adet}</Text>
                        <View style={[settingsStyles.chartBar, {height : (adet / enCok) * GRAFIK_YUKSEKLIGI}]}/>
                    </View>
                ))}
            </View>
            <View style={settingsStyles.chartAxis}/>
            <View style={settingsStyles.chart}>
                {aylar.map(({anahtar, ay}) => (
                    <View key={anahtar} style={settingsStyles.chartColumn}>
                        <Text style={settingsStyles.chartLabel}>{ay}</Text>
                    </View>
                ))}
            </View>
        </View>
    )
}
export default AylikGrafik
