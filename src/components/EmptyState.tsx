import {View, Text} from 'react-native'
import React from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Ionicons, {IoniconsIconName} from "@react-native-vector-icons/ionicons";

interface Props {
    ikon? : IoniconsIconName;
    baslik : string;
    aciklama : string;
}

const EmptyState = ({ikon = "fish-outline", baslik, aciklama} : Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    return (
        <View style={homeStyles.emptyContainer}>
            <LinearGradient colors={colors.gradients.empty}
                            style={homeStyles.emptyIconContainer}
            >
                <Ionicons name={ikon} size={70} color={colors.primary} />
            </LinearGradient>
            <Text style={homeStyles.emptyText}>{baslik}</Text>
            <Text style={homeStyles.emptySubtext}>{aciklama}</Text>
        </View>
    )
}
export default EmptyState
