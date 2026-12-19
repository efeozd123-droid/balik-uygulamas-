import {View, Text} from 'react-native'
import React from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

const EmptyState = () => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    return (
        <View style={homeStyles.emptyContainer}>
            <LinearGradient colors={colors.gradients.empty}
                            style={homeStyles.emptyIconContainer}
            >
                <Ionicons name="fish-outline" size={70} color={colors.primary} />
            </LinearGradient>
            <Text style={homeStyles.emptyText}>Henüz Av Yok</Text>
            <Text style={homeStyles.emptySubtext}>İlk avını yukarıdaki formdan ekle 🎣</Text>
        </View>
    )
}
export default EmptyState
