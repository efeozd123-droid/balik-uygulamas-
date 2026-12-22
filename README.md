# Balık Avı Günlüğü 🎣

Tuttuğun balıkları kaydedip takip edebileceğin React Native (Expo) uygulaması.
Veriler **Convex** veritabanında saklanır.

Bu uygulama yapay zekâ desteğiyle yapılmıştır.

## Özellikler

- Balık türü, ağırlık (kg), boy (cm), yer, yem, tarih ve notla av kaydı ekleme
- Ava kameradan veya galeriden fotoğraf ekleme, fotoğrafı büyütme
- Kayıtları düzenleme ve silme
- Türe, yere veya yeme göre arama; tarihe ve ağırlığa göre sıralama
- Denize geri bırakılan balıkları işaretleme ve filtreleme
- İstatistikler: özet, son 6 ayın grafiği, tür rekorları, en verimli yerler ve yemler
- Şehre göre hava durumu, 3 günlük tahmin ve rüzgâra göre av notu
- Balıkçı Dayılar: İzmir Körfezi'nin bölgelerine göre balık, yem ve takım bilgisi, av yasağı uyarısı ve en çok tutulan türe özel ipucu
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

Convex fonksiyonları, arama/sıralama, istatistik, hava durumu ve dayı tavsiyeleri test edilir.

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
  app/(tabs)/          Sekmeler: Avlarım, Hava, İstatistik, Dayılar, Ayarlar
  app/about.tsx        Hakkında sayfası (Ayarlar'dan açılır)
  components/          Ekranların kullandığı bileşenler
    AvFormu, FormAlani, FotografSecici, TarihSecici   Ekleme/düzenleme formu
    AvKarti, AramaFiltre, FotografModal, Header       Av listesi
    ProgressStats, AylikGrafik, GrupListesi           İstatistikler
    HavaKartlari                                      Hava durumu
    DayiSecici, DayiBilgisi, KonusmaBalonu            Balıkçı dayılar
    SayfaDuzeni, Bolum, EmptyState, LoadingScreen     Ortak bileşenler
    Tercihler, HakkindaBaglantisi, Tehlike            Ayarlar
  hooks/
    useTheme           Tema (açık / karanlık)
    useAvFormu         Form değerleri ve kaydetme
    useHavaDurumu      Hava durumunu getirme, son şehri saklama
  styles/              Stil dosyaları
  utils/
    av, filtre, istatistik, hava   Hesaplama ve veri fonksiyonları
    dayilar                        Dayılar, bölge bilgileri ve tür tavsiyeleri
    foto, uyari                    Fotoğraf seçme/yükleme, uyarı pencereleri
tests/                 Otomatik testler
```

## Kullanılan Dış Kaynaklar

- [Expo](https://docs.expo.dev) ve [React Native](https://reactnative.dev)
- [Convex](https://docs.convex.dev): veritabanı ve dosya deposu
- [Open-Meteo](https://open-meteo.com): hava durumu verisi (CC BY 4.0), konum verisi GeoNames
- [Ionicons](https://ionic.io/ionicons): ikonlar
- [DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker): tarih seçici

Balıkçı Dayılar sayfasındaki bölge bilgileri şu kaynaklardan derlendi. Dayılar hayali karakterlerdir.
Yasaklar ve boy sınırları değişebilir, ava çıkmadan güncel tebliğe bakılmalıdır.

- [6/2 Numaralı Amatör Amaçlı Su Ürünleri Avcılığı Tebliği](https://mevzuat.gov.tr/MevzuatMetin/yonetmelik/9.5.40946.pdf) ve [16 Nisan 2025 değişikliği](https://www.resmigazete.gov.tr/eskiler/2025/04/20250416-4.htm): iç körfezdeki av yasağının sınırı
- [NTV](https://www.ntv.com.tr/galeri/turkiye/izmir-korfezinde-balik-tutulmamasi-icin-uyari-afisleri-asildi,y9Ly8ZuC6Umr1YWa2fWGeA) ve [Ege Postası](https://www.egepostasi.com/haber/Korfez-de-olumler-sonrasi-olta-atanlar-tepki-cekmisti-1986-dan-beri-avlanmak-yasak/369039): iç körfezde av yasağı haberleri
- [Alamatra kıyı rehberi](https://alamatra.com.tr/izmir-korfezi-kiyi-balikciligi-rehberi-izmir-korfezin-balik-nerelerde-avlanir/), [Olta Balıkçılığı blogu](http://avlakyerleri.blogspot.com/2017/03/) ve [Karşıyaka Haber](https://www.karsiyakahaber.com/cevre/karsiyakada-avlanan-balik-bir-baska-oluyor/1377): Karantina ve Bostanlı kıyılarında balık, yem ve takım
- [İz Gazete](https://www.izgazete.net/izmirde-balik-tutulacak-yerler-hangi-ilcede-hangi-balik-var), [Türk Balık Avı](https://www.turkbalikavi.com/konu/guzelbahce-av-meralari-avlak-yerleri.7324/) ve [Balık Tahmini](https://baliktahmini.com/blog/izmir-balik-avi-yerleri-rehberi): bölgelere göre balık, yem ve takım
