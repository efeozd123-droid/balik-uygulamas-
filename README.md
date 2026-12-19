# Balık Avı Günlüğü 🎣

Tuttuğun balıkları kaydedip takip edebileceğin React Native (Expo) uygulaması.
Veriler **Convex** veritabanında saklanır.

## Özellikler

- Balık türü, ağırlık (kg), yer ve notla av kaydı ekleme
- Kayıtları düzenleme ve silme
- Denize geri bırakılan balıkları işaretleme
- İstatistikler: toplam av, toplam ağırlık, en ağır balık, geri bırakılan sayısı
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

## Veritabanı

`convex/schema.ts` içindeki **avlar** tablosu:

| Alan               | Tip       | Açıklama                         |
|--------------------|-----------|----------------------------------|
| `balikTuru`        | string    | Örn: Levrek, Çipura              |
| `agirlik`          | number    | kg cinsinden                     |
| `yer`              | string    | Avın yapıldığı yer               |
| `notlar`           | string?   | İsteğe bağlı not                 |
| `serbestBirakildi` | boolean   | Balık denize geri bırakıldı mı?  |
| `_creationTime`    | number    | Convex'in otomatik eklediği tarih |

`convex/avlar.ts` içindeki fonksiyonlar:

| Fonksiyon                | Tür      | Görevi                              |
|--------------------------|----------|-------------------------------------|
| `getAvlar`               | query    | Tüm avları en yeniden eskiye getirir |
| `avEkle`                 | mutation | Yeni av ekler                        |
| `avGuncelle`             | mutation | Avı günceller                        |
| `avSil`                  | mutation | Avı siler                            |
| `toggleSerbestBirakildi` | mutation | Geri bırakıldı işaretini değiştirir  |
| `avlariTemizle`          | mutation | Tüm avları siler                     |

## Klasör Yapısı

```
convex/
  schema.ts            Veritabanı şeması
  avlar.ts             Query ve mutation fonksiyonları
src/
  app/
    _layout.tsx        ConvexProvider + ThemeProvider + Stack
    (tabs)/
      _layout.tsx      Alt sekmeler (Avlarım, Ayarlar, Hakkında)
      index.tsx        Av listesi, düzenleme, silme
      settings.tsx     İstatistikler, tercihler, sıfırlama
      about.tsx        Hakkında
  components/          Header, AvGiris, EmptyState, LoadingScreen,
                       ProgressStats, Tercihler, Tehlike
  hooks/useTheme.tsx   Tema context'i (açık / karanlık)
  styles/              createHomeStyles, createSettingsStyles
  utils/av.ts          Ağırlık ve tarih yardımcı fonksiyonları
```
