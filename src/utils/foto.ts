import {Platform} from "react-native";
import * as ImagePicker from "expo-image-picker";
import {File, UploadType} from "expo-file-system";
import {Id} from "../../convex/_generated/dataModel";

export type FotografKaynagi = "kamera" | "galeri";

const AYARLAR : ImagePicker.ImagePickerOptions = {
    mediaTypes : ["images"],
    quality : 0.5, // Yükleme hızlı olsun diye fotoğraf sıkıştırılır
};

// Kamerayı veya galeriyi açar, seçilen fotoğrafın telefondaki adresini döner
// Kullanıcı vazgeçerse null döner
export const fotografSec = async (kaynak : FotografKaynagi) : Promise<string | null> => {
    if(kaynak === "kamera"){
        const izin = await ImagePicker.requestCameraPermissionsAsync();
        if(!izin.granted) throw new Error("Fotoğraf çekmek için kamera izni vermelisin.");
    }
    const sonuc = kaynak === "kamera"
        ? await ImagePicker.launchCameraAsync(AYARLAR)
        : await ImagePicker.launchImageLibraryAsync(AYARLAR);
    return sonuc.canceled ? null : sonuc.assets[0].uri;
};

// Fotoğrafı Convex dosya deposuna yükler ve depodaki id'sini döner
export const fotografYukle = async (yuklemeAdresi : string, uri : string) : Promise<Id<"_storage">> => {
    if(Platform.OS === "web"){
        const dosya = await (await fetch(uri)).blob();
        const cevap = await fetch(yuklemeAdresi, {
            method : "POST",
            headers : {"Content-Type" : dosya.type || "image/jpeg"},
            body : dosya,
        });
        if(!cevap.ok) throw new Error(`Fotoğraf yüklenemedi (${cevap.status})`);
        return (await cevap.json()).storageId;
    }

    const cevap = await new File(uri).upload(yuklemeAdresi, {
        httpMethod : "POST",
        uploadType : UploadType.BINARY_CONTENT,
        headers : {"Content-Type" : "image/jpeg"},
    });
    if(cevap.status !== 200) throw new Error(`Fotoğraf yüklenemedi (${cevap.status})`);
    return JSON.parse(cevap.body).storageId;
};
