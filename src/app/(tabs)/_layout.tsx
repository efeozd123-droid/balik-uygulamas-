import React from 'react'
import {Tabs} from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";

const TabsLayout = () => {
    const {colors} = useTheme();
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor : colors.primary,
            tabBarInactiveTintColor : colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.surface,
                borderTopColor: colors.border,
                borderTopWidth : 2,
                height: 90,
                paddingBottom : 30,
                paddingTop: 10,
            },
            tabBarLabelStyle: {
                fontSize : 14,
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
