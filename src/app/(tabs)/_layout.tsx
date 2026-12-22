import React from 'react'
import {Tabs} from "expo-router";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";

const TabsLayout = () => {
    const {colors} = useTheme();
    // Telefonun alt çizgisi/tuşları için bırakılacak boşluk
    const {bottom} = useSafeAreaInsets();
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor : colors.primary,
            tabBarInactiveTintColor : colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.surface,
                borderTopColor: colors.border,
                borderTopWidth : 2,
                height: 70 + bottom,
                paddingBottom : 4 + bottom,
                paddingTop: 6,
            },
            tabBarLabelStyle: {
                fontSize : 12,
                fontWeight: "600",
            },
        }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title : "Avlarım",
                    tabBarIcon: ({color,size})=>(
                        <Ionicons name={"fish-outline"} size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="weather"
                options={{
                    title : "Hava",
                    tabBarIcon : ({color,size})=>(
                        <Ionicons name={"partly-sunny"} size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="stats"
                options={{
                    title : "İstatistik",
                    tabBarIcon : ({color,size})=>(
                        <Ionicons name={"stats-chart"} size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title : "Ayarlar",
                    tabBarIcon : ({color,size})=>(
                        <Ionicons name={"settings"} size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    title : "Hakkında",
                    tabBarIcon : ({color,size})=>(
                        <Ionicons name={"information-circle"} size={size} color={color}/>
                    )
                }}
            />
        </Tabs>
    )
}
export default TabsLayout
