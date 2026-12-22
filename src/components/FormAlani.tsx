import {Text, TextInput, TextInputProps, View} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";

// Üstünde etiketi olan yazı kutusu
const FormAlani = ({etiket, ...kutuOzellikleri} : {etiket : string} & TextInputProps) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);
    return (
        <View style={formStyles.field}>
            <Text style={formStyles.label}>{etiket}</Text>
            <TextInput
                style={formStyles.input}
                placeholderTextColor={colors.textMuted}
                accessibilityLabel={etiket}
                {...kutuOzellikleri}
            />
        </View>
    )
}
export default FormAlani
