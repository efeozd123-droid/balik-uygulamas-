import {Text, View, StatusBar, FlatList} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {LinearGradient} from "expo-linear-gradient";
import Header from "@/components/Header";
import AvGiris from "@/components/AvGiris";
import LoadingScreen from "@/components/LoadingScreen";
import EmptyState from "@/components/EmptyState";
import {useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import {Doc} from "../../../convex/_generated/dataModel";
import Ionicons from "@react-native-vector-icons/ionicons";
import {agirlikYaz, tarihYaz} from "@/utils/av";

type Av = Doc<"avlar">

export default function Index() {
  const {colors} = useTheme();
  const homeStyles = createHomeStyles(colors);

  const avlar = useQuery(api.avlar.getAvlar);
  // useQuery veri gelene kadar undefined döner
  const isLoading = avlar === undefined;
  if(isLoading) return <LoadingScreen />;

  const renderAvItem = ({item} : {item : Av}) => {
      return(
          <View style={homeStyles.avItemWrapper}>
              <LinearGradient
                  colors={colors.gradients.surface}
                  style={homeStyles.avItem}
                  start={{x:0,y:0}}
                  end={{x:1,y:1}}
              >
                  <View style={homeStyles.avTextContainer}>
                      {/* Balık türü ve ağırlık */}
                      <View style={homeStyles.avTitleRow}>
                          <Text style={homeStyles.avTitle}>{item.balikTuru}</Text>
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
                      {item.notlar && <Text style={homeStyles.avNote}>“{item.notlar}”</Text>}
                  </View>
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
