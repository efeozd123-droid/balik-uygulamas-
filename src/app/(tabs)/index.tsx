import {FlatList, Pressable, StatusBar} from "react-native";
import {useState} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import Ionicons from "@react-native-vector-icons/ionicons";
import {api} from "../../../convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Header from "@/components/Header";
import AramaFiltre from "@/components/AramaFiltre";
import AvFormu from "@/components/AvFormu";
import AvKarti from "@/components/AvKarti";
import EmptyState from "@/components/EmptyState";
import FotografModal from "@/components/FotografModal";
import LoadingScreen from "@/components/LoadingScreen";
import {Av} from "@/utils/av";
import {avlariFiltrele, BOS_FILTRE} from "@/utils/filtre";
import {onayIste, uyar} from "@/utils/uyari";

export default function Index() {
  const {colors} = useTheme();
  const homeStyles = createHomeStyles(colors);

  const [filtre, setFiltre] = useState(BOS_FILTRE);
  // Açık olan form: "yeni" ekleme, bir av ise o avı düzenleme, null ise kapalı
  const [acikForm, setAcikForm] = useState<Av | "yeni" | null>(null);
  const [buyukFotograf, setBuyukFotograf] = useState<string | null>(null);

  const toggleSerbest = useMutation(api.avlar.toggleSerbestBirakildi);
  const avSil = useMutation(api.avlar.avSil);

  const avlar = useQuery(api.avlar.getAvlar);
  // useQuery veri gelene kadar undefined döner
  if(avlar === undefined) return <LoadingScreen />;

  const handleToggleSerbest = async (av : Av) => {
      try {
          await toggleSerbest({id : av._id});
      } catch (error) {
          console.log("Toggle hatası",error);
          uyar("HATA","İşaretleme Hatası!");
      }
  }

  const handleAvSil = (av : Av) => {
      onayIste("Av Sil","Bu av kaydını silmek istediğine emin misin?","Sil", async () => {
          try {
              await avSil({id : av._id});
          } catch (error) {
              console.log("Silme Hatası",error);
              uyar("HATA","Silme Hatası");
          }
      });
  }

  return (
      <LinearGradient
          colors={colors.gradients.background}
          style={homeStyles.container}
      >
          <StatusBar barStyle={colors.statusBarStyle} />
          <SafeAreaView style={homeStyles.safeArea} edges={["top", "left", "right"]}>
              <Header/>
              {avlar.length > 0 && <AramaFiltre filtre={filtre} onDegistir={setFiltre}/>}
              <FlatList
                  data={avlariFiltrele(avlar, filtre)}
                  keyExtractor={(av) => av._id}
                  renderItem={({item}) => (
                      <AvKarti
                          av={item}
                          onFotografAc={setBuyukFotograf}
                          onSerbestDegistir={() => handleToggleSerbest(item)}
                          onDuzenle={() => setAcikForm(item)}
                          onSil={() => handleAvSil(item)}
                      />
                  )}
                  ListEmptyComponent={avlar.length === 0
                      ? <EmptyState baslik="Henüz Av Yok" aciklama="İlk avını sağ alttaki + butonuyla ekle 🎣"/>
                      : <EmptyState ikon="search" baslik="Sonuç Yok" aciklama="Aramayı veya filtreyi değiştirip tekrar dene"/>}
                  style={homeStyles.avList}
                  contentContainerStyle={homeStyles.avListContent}
                  keyboardShouldPersistTaps="handled"
              />
          </SafeAreaView>

          {/* Av ekleme butonu */}
          <Pressable
              style={homeStyles.addButtonWrapper}
              onPress={() => setAcikForm("yeni")}
              accessibilityRole="button"
              accessibilityLabel="Yeni av ekle"
          >
              <LinearGradient colors={colors.gradients.primary} style={homeStyles.addButton}>
                  <Ionicons name="add" size={32} color="#fff" />
              </LinearGradient>
          </Pressable>

          {acikForm && (
              <AvFormu
                  av={acikForm === "yeni" ? undefined : acikForm}
                  onKapat={() => setAcikForm(null)}
              />
          )}
          {buyukFotograf && <FotografModal url={buyukFotograf} onKapat={() => setBuyukFotograf(null)}/>}
      </LinearGradient>
  );
}
