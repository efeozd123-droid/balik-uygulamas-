import {Alert, Platform} from "react-native";

// Alert.alert tarayıcıda çalışmadığı için web'de tarayıcının kendi pencereleri kullanılır

export const uyar = (baslik : string, mesaj : string) => {
    if(Platform.OS === "web") window.alert(`${baslik}\n${mesaj}`);
    else Alert.alert(baslik, mesaj);
};

export const onayIste = (baslik : string, mesaj : string, onayMetni : string, onayla : () => void) => {
    if(Platform.OS === "web"){
        if(window.confirm(`${baslik}\n${mesaj}`)) onayla();
        return;
    }
    Alert.alert(baslik, mesaj, [
        {text : "Vazgeç", style : "cancel"},
        {text : onayMetni, style : "destructive", onPress : onayla},
    ]);
};
