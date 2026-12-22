import {Modal, Pressable} from 'react-native'
import React from 'react'
import {Image} from "expo-image";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";

// Fotoğrafı tam ekran gösterir, dokununca kapanır
const FotografModal = ({url, onKapat} : {url : string; onKapat : () => void}) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    return (
        <Modal transparent animationType="fade" onRequestClose={onKapat}>
            <Pressable
                style={homeStyles.photoModal}
                onPress={onKapat}
                accessibilityRole="button"
                accessibilityLabel="Fotoğrafı kapat"
            >
                <Image source={{uri : url}} style={homeStyles.photoModalImage} contentFit="contain"/>
            </Pressable>
        </Modal>
    )
}
export default FotografModal
