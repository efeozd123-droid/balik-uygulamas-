import {ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, View} from 'react-native'
import React from 'react'
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import useAvFormu from "@/hooks/useAvFormu";
import {createFormStyles} from "@/styles/form.styles";
import FormAlani from "@/components/FormAlani";
import FotografSecici from "@/components/FotografSecici";
import TarihSecici from "@/components/TarihSecici";
import {Av} from "@/utils/av";

interface Props {
    av? : Av; // Verilirse bu kayıt düzenlenir
    onKapat : () => void;
}

const AvFormu = ({av, onKapat} : Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);
    const {form, degistir, fotografEkle, kaydet, kaydediliyor} = useAvFormu(av, onKapat);

    return (
        <Modal animationType="slide" onRequestClose={onKapat}>
            <SafeAreaProvider>
                <SafeAreaView style={formStyles.container}>
                    <View style={formStyles.header}>
                        <Text style={formStyles.title}>{av ? "Avı Düzenle" : "Yeni Av"}</Text>
                        <Pressable onPress={onKapat} hitSlop={12} accessibilityRole="button" accessibilityLabel="Kapat">
                            <Ionicons name="close" size={28} color={colors.text}/>
                        </Pressable>
                    </View>
                    <KeyboardAvoidingView
                        style={formStyles.flex}
                        behavior={Platform.OS === "ios" ? "padding" : undefined}
                    >
                        <ScrollView contentContainerStyle={formStyles.content} keyboardShouldPersistTaps="handled">
                            <FotografSecici
                                uri={form.fotograf?.uri}
                                onEkle={fotografEkle}
                                onKaldir={() => degistir({fotograf : null})}
                            />
                            <FormAlani
                                etiket="Balık türü *"
                                placeholder="Örn: Levrek"
                                value={form.balikTuru}
                                onChangeText={(balikTuru) => degistir({balikTuru})}
                            />
                            <View style={formStyles.row}>
                                <FormAlani
                                    etiket="Ağırlık (kg) *"
                                    placeholder="Örn: 2,5"
                                    keyboardType="decimal-pad"
                                    value={form.agirlik}
                                    onChangeText={(agirlik) => degistir({agirlik})}
                                />
                                <FormAlani
                                    etiket="Boy (cm)"
                                    placeholder="Örn: 45"
                                    keyboardType="decimal-pad"
                                    value={form.boy}
                                    onChangeText={(boy) => degistir({boy})}
                                />
                            </View>
                            <FormAlani
                                etiket="Yer *"
                                placeholder="Örn: Boğaz"
                                value={form.yer}
                                onChangeText={(yer) => degistir({yer})}
                            />
                            <View>
                                <Text style={formStyles.label}>Av tarihi</Text>
                                <TarihSecici tarih={form.tarih} onDegistir={(tarih) => degistir({tarih})}/>
                            </View>
                            <FormAlani
                                etiket="Yem"
                                placeholder="Örn: Karides"
                                value={form.yem}
                                onChangeText={(yem) => degistir({yem})}
                            />
                            <FormAlani
                                etiket="Not"
                                placeholder="İsteğe bağlı"
                                value={form.notlar}
                                onChangeText={(notlar) => degistir({notlar})}
                                multiline
                            />
                            <Pressable onPress={kaydet} disabled={kaydediliyor} accessibilityRole="button">
                                <LinearGradient
                                    colors={kaydediliyor ? colors.gradients.muted : colors.gradients.primary}
                                    style={formStyles.saveButton}
                                >
                                    {kaydediliyor
                                        ? <ActivityIndicator color="#fff"/>
                                        : <Text style={formStyles.saveButtonText}>Kaydet</Text>}
                                </LinearGradient>
                            </Pressable>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </SafeAreaProvider>
        </Modal>
    )
}
export default AvFormu
