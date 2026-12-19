import {Text, View, Pressable, StatusBar, FlatList, Alert, TextInput} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {LinearGradient} from "expo-linear-gradient";
import Header from "@/components/Header";
import AvGiris from "@/components/AvGiris";
import LoadingScreen from "@/components/LoadingScreen";
import EmptyState from "@/components/EmptyState";
import {useMutation, useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import {Doc, Id} from "../../../convex/_generated/dataModel";
import Ionicons from "@react-native-vector-icons/ionicons";
import {useState} from "react";
import {agirlikCevir, agirlikYaz, tarihYaz} from "@/utils/av";

type Av = Doc<"avlar">

export default function Index() {
  const {colors} = useTheme();
  const homeStyles = createHomeStyles(colors);

  // Düzenlenen kaydın id'si ve formdaki değerler
  const [idDuzenle, setIdDuzenle] = useState<Id<"avlar"> | null>(null);
  const [turDuzenle, setTurDuzenle] = useState("");
  const [agirlikDuzenle, setAgirlikDuzenle] = useState("");
  const [yerDuzenle, setYerDuzenle] = useState("");
  const [notDuzenle, setNotDuzenle] = useState("");

  const toggleSerbest = useMutation(api.avlar.toggleSerbestBirakildi);
  const avSil = useMutation(api.avlar.avSil);
  const avGuncelle = useMutation(api.avlar.avGuncelle);

  const avlar = useQuery(api.avlar.getAvlar);
  // useQuery veri gelene kadar undefined döner
  const isLoading = avlar === undefined;
  if(isLoading) return <LoadingScreen />;

  const handleAvDuzenle = (av : Av) => {
      setTurDuzenle(av.balikTuru);
      setAgirlikDuzenle(String(av.agirlik).replace(".", ","));
      setYerDuzenle(av.yer);
      setNotDuzenle(av.notlar ?? "");
      setIdDuzenle(av._id);
  }

  const handleIptalDuzenle = () => {
      setTurDuzenle("");
      setAgirlikDuzenle("");
      setYerDuzenle("");
      setNotDuzenle("");
      setIdDuzenle(null);
  }

  const handleAvKaydet = async () => {
      if(!idDuzenle) return;

      if(!turDuzenle.trim() || !yerDuzenle.trim()){
          Alert.alert("HATA","Balık türü ve yer boş olamaz!");
          return;
      }
      const agirlikSayi = agirlikCevir(agirlikDuzenle);
      if(agirlikSayi === null){
          Alert.alert("HATA","Ağırlık 0'dan büyük bir sayı olmalı! (Örn: 2,5)");
          return;
      }

      try{
          await avGuncelle({
              id : idDuzenle,
              balikTuru : turDuzenle.trim(),
              agirlik : agirlikSayi,
              yer : yerDuzenle.trim(),
              notlar : notDuzenle.trim() || undefined,
          });
          handleIptalDuzenle();
      }
      catch (e) {
          console.log("Düzenleme Hatası",e);
          Alert.alert("HATA","Düzenleme Hatası");
      }
  }

  const handleAvSil = (id : Id<"avlar">) => {
      Alert.alert("Av Sil","Bu av kaydını silmek istediğine emin misin?",[
          {text:"Hayır",style:"cancel"},
          {
              text:"Evet",
              style:"destructive",
              onPress: async () => {
                  try {
                      await avSil({id});
                  } catch (e) {
                      console.log("Silme Hatası",e);
                      Alert.alert("HATA","Silme Hatası");
                  }
              }
          },
      ])
  }

  const handleToggleSerbest = async (id : Id<"avlar">) => {
      try {
          await toggleSerbest({id});
      } catch (error) {
          console.log("Toggle hatası",error);
          Alert.alert("HATA","İşaretleme Hatası!");
      }
  }

  const renderAvItem = ({item} : {item : Av}) => {
      const isEditing = idDuzenle === item._id;
      return(
          <View style={homeStyles.avItemWrapper}>
              <LinearGradient
                  colors={colors.gradients.surface}
                  style={homeStyles.avItem}
                  start={{x:0,y:0}}
                  end={{x:1,y:1}}
              >
                  {/* Geri bırakıldı butonu */}
                  <Pressable
                      style={homeStyles.checkbox}
                      onPress={() => handleToggleSerbest(item._id)}
                  >
                      <LinearGradient
                          colors={item.serbestBirakildi ? colors.gradients.success : colors.gradients.muted}
                          style={[
                              homeStyles.checkboxInner,
                              {borderColor: item.serbestBirakildi ? "transparent" : colors.border},
                          ]}
                      >
                          {item.serbestBirakildi && <Ionicons name="water" size={16} color="#fff"/>}
                      </LinearGradient>
                  </Pressable>

                  {isEditing ? (
                      <View style={homeStyles.editContainer}>
                          <TextInput
                              style={homeStyles.editInput}
                              value={turDuzenle}
                              onChangeText={setTurDuzenle}
                              autoFocus
                              placeholder="Balık türü"
                              placeholderTextColor={colors.textMuted}
                          />
                          <TextInput
                              style={homeStyles.editInput}
                              value={agirlikDuzenle}
                              onChangeText={setAgirlikDuzenle}
                              keyboardType="decimal-pad"
                              placeholder="Ağırlık (kg)"
                              placeholderTextColor={colors.textMuted}
                          />
                          <TextInput
                              style={homeStyles.editInput}
                              value={yerDuzenle}
                              onChangeText={setYerDuzenle}
                              placeholder="Yer"
                              placeholderTextColor={colors.textMuted}
                          />
                          <TextInput
                              style={homeStyles.editInput}
                              value={notDuzenle}
                              onChangeText={setNotDuzenle}
                              placeholder="Not (isteğe bağlı)"
                              placeholderTextColor={colors.textMuted}
                          />
                          <View style={homeStyles.editButtons}>
                              <Pressable onPress={handleAvKaydet}>
                                  <LinearGradient colors={colors.gradients.success}
                                                  style={homeStyles.editButton}>
                                      <Ionicons name="checkmark" size={16} color="#fff"/>
                                      <Text style={homeStyles.editButtonText}>Kaydet</Text>
                                  </LinearGradient>
                              </Pressable>
                              <Pressable onPress={handleIptalDuzenle}>
                                  <LinearGradient colors={colors.gradients.muted}
                                                  style={homeStyles.editButton}>
                                      <Ionicons name="close" size={16} color="#fff"/>
                                      <Text style={homeStyles.editButtonText}>İptal</Text>
                                  </LinearGradient>
                              </Pressable>
                          </View>
                      </View>
                  ) : (
                      <View style={homeStyles.avTextContainer}>
                          {/* Balık türü ve ağırlık */}
                          <View style={homeStyles.avTitleRow}>
                              <Text
                                  style={[
                                      homeStyles.avTitle,
                                      item.serbestBirakildi && {color : colors.success},
                                  ]}
                              >{item.balikTuru}</Text>
                              <Text style={homeStyles.avWeight}>{agirlikYaz(item.agirlik)}</Text>
                          </View>
                          {/* Yer ve tarih */}
                          <View style={homeStyles.avDetailRow}>
                              <Ionicons name="location-outline" size={16} color={colors.textMuted}/>
                              <Text style={homeStyles.avDetailText}>{item.yer}</Text>
                          </View>
                          <View style={homeStyles.avDetailRow}>
                              <Ionicons name="time-outline" size={16} color={colors.textMuted}/>
                              <Text style={homeStyles.avDetailText}>{tarihYaz(item._creationTime)}</Text>
                          </View>
                          {/* Not */}
                          {item.notlar ? <Text style={homeStyles.avNote}>“{item.notlar}”</Text> : null}
                          {/* Geri bırakıldı etiketi */}
                          {item.serbestBirakildi && (
                              <View style={homeStyles.badge}>
                                  <Text style={homeStyles.badgeText}>Denize geri bırakıldı</Text>
                              </View>
                          )}
                          {/* Düzenle ve Sil Butonları */}
                          <View style={homeStyles.avActions}>
                              <Pressable onPress={() => handleAvDuzenle(item)}>
                                  <LinearGradient
                                      colors={colors.gradients.warning}
                                      style={homeStyles.actionButton}
                                  >
                                      <Ionicons name="pencil" size={14} color="#fff"/>
                                  </LinearGradient>
                              </Pressable>
                              <Pressable onPress={() => handleAvSil(item._id)}>
                                  <LinearGradient
                                      colors={colors.gradients.danger}
                                      style={homeStyles.actionButton}
                                  >
                                      <Ionicons name="trash" size={14} color="#fff"/>
                                  </LinearGradient>
                              </Pressable>
                          </View>
                      </View>
                  )}
              </LinearGradient>
          </View>
      )
  }

  return (
      <LinearGradient
          colors={colors.gradients.background}
          style={homeStyles.container}
      >
          <StatusBar barStyle={colors.statusBarStyle} />
          <SafeAreaView style={homeStyles.safeArea}>
              <Header/>
              <AvGiris/>
              <FlatList
                  data={avlar}
                  ListEmptyComponent={<EmptyState/>}
                  keyExtractor={(item) => item._id}
                  renderItem = {renderAvItem}
                  style={homeStyles.avList}
                  contentContainerStyle={homeStyles.avListContent}
                  keyboardShouldPersistTaps="handled"
              />
          </SafeAreaView>
      </LinearGradient>
  );
}
