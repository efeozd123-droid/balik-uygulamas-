# Balık Avı Günlüğü 🎣

Tuttuğun balıkları kaydedip takip edebileceğin React Native (Expo) uygulaması.
Veriler **Convex** veritabanında saklanır.

## Özellikler

- Balık türü, ağırlık (kg), boy (cm), yer, yem, tarih ve notla av kaydı ekleme
- Ava kameradan veya galeriden fotoğraf ekleme, fotoğrafı büyütme
- Kayıtları düzenleme ve silme
- Türe, yere veya yeme göre arama; tarihe ve ağırlığa göre sıralama
- Denize geri bırakılan balıkları işaretleme ve filtreleme
- İstatistikler: özet, son 6 ayın grafiği, tür rekorları, en verimli yerler ve yemler
- Şehre göre hava durumu, 3 günlük tahmin ve rüzgâra göre av notu
- Karanlık mod (tercih telefonda saklanır)
- Tüm kayıtları sıfırlama

## Kurulum ve Çalıştırma

1. Paketleri yükle:

   ```bash
   npm install
   ```

2. Convex veritabanını başlat (ilk seferde Convex hesabınla giriş yapıp yeni proje oluşturur,
   `.env.local` dosyasını kendisi yazar). Bu terminal açık kalmalı:

   ```bash
   npx convex dev
   ```

3. Yeni bir terminalde uygulamayı başlat:

   ```bash
   npx expo start
   ```

   Telefondaki **Expo Go** ile QR kodu okut. Tarayıcıda denemek için `w` tuşuna bas.

Örnek yapılandırma `.env.example` dosyasındadır. Hava durumu servisi API anahtarı istemez.

## Testler

```bash
npm test
```

Convex fonksiyonları, arama/sıralama, istatistik ve hava durumu hesaplamaları test edilir.

## Veritabanı

`convex/schema.ts` içindeki **avlar** tablosu:

| Alan               | Tip            | Açıklama                                   |
|--------------------|----------------|--------------------------------------------|
| `balikTuru`        | string         | Örn: Levrek, Çipura                        |
| `agirlik`          | number         | kg cinsinden                               |
| `yer`              | string         | Avın yapıldığı yer                         |
| `notlar`           | string?        | İsteğe bağlı not                           |
| `avTarihi`         | number?        | Avın tarihi (yoksa `_creationTime` geçerli) |
| `boy`              | number?        | cm cinsinden                               |
| `yem`              | string?        | Kullanılan yem                             |
| `fotografId`       | Id<_storage>?  | Convex dosya deposundaki fotoğraf          |
| `serbestBirakildi` | boolean        | Balık denize geri bırakıldı mı?            |
| `_creationTime`    | number         | Convex'in otomatik eklediği tarih          |

Fotoğrafların kendisi Convex dosya deposunda durur, tabloda sadece id'leri tutulur.
Av silinince veya fotoğraf değişince eski fotoğraf depodan da silinir.

`convex/avlar.ts` içindeki fonksiyonlar:

| Fonksiyon                | Tür      | Görevi                                       |
|--------------------------|----------|----------------------------------------------|
| `getAvlar`               | query    | Avları tarih ve fotoğraf adresiyle getirir   |
| `fotografYuklemeAdresi`  | mutation | Fotoğraf yüklemek için geçici adres oluşturur |
| `avEkle`                 | mutation | Yeni av ekler                                |
| `avGuncelle`             | mutation | Avı günceller                                |
| `avSil`                  | mutation | Avı ve fotoğrafını siler                     |
| `toggleSerbestBirakildi` | mutation | Geri bırakıldı işaretini değiştirir          |
| `avlariTemizle`          | mutation | Tüm avları ve fotoğrafları siler             |

## Klasör Yapısı

```
convex/
  schema.ts            Veritabanı şeması
  avlar.ts             Query ve mutation fonksiyonları
src/
  app/(tabs)/          Ekranlar: Avlarım, Hava, İstatistik, Ayarlar, Hakkında
  components/          Ekranların kullandığı bileşenler
    AvFormu, FormAlani, FotografSecici, TarihSecici   Ekleme/düzenleme formu
    AvKarti, AramaFiltre, FotografModal, Header       Av listesi
    ProgressStats, AylikGrafik, GrupListesi           İstatistikler
    HavaKartlari                                      Hava durumu
    SayfaDuzeni, Bolum, EmptyState, LoadingScreen     Ortak bileşenler
    Tercihler, Tehlike                                Ayarlar
  hooks/
    useTheme           Tema (açık / karanlık)
    useAvFormu         Form değerleri ve kaydetme
    useHavaDurumu      Hava durumunu getirme, son şehri saklama
  styles/              Stil dosyaları
  utils/
    av, filtre, istatistik, hava   Hesaplama ve veri fonksiyonları
    foto, uyari                    Fotoğraf seçme/yükleme, uyarı pencereleri
tests/                 Otomatik testler
```

## Kullanılan Dış Kaynaklar

- [Expo](https://docs.expo.dev) ve [React Native](https://reactnative.dev)
- [Convex](https://docs.convex.dev): veritabanı ve dosya deposu
- [Open-Meteo](https://open-meteo.com): hava durumu verisi (CC BY 4.0), konum verisi GeoNames
- [Ionicons](https://ionic.io/ionicons): ikonlar
- [DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker): tarih seçici
