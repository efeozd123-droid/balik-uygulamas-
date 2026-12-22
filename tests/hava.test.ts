import {afterEach, expect, test, vi} from "vitest";
import {avUygunlugu, havaAciklamasi, havaDurumuGetir} from "@/utils/hava";

afterEach(() => vi.unstubAllGlobals());

const cevapVer = (...cevaplar : object[]) => {
    const sahteFetch = vi.fn();
    for (const cevap of cevaplar) sahteFetch.mockResolvedValueOnce(Response.json(cevap));
    vi.stubGlobal("fetch", sahteFetch);
    return sahteFetch;
};

test("şehrin koordinatıyla hava durumunu getirir", async () => {
    const sahteFetch = cevapVer(
        {results : [{name : "İzmir", latitude : 38.4, longitude : 27.1}]},
        {
            current : {temperature_2m : 14.6, relative_humidity_2m : 70, wind_speed_10m : 12.2, weather_code : 3},
            daily : {
                time : ["2026-12-22", "2026-12-23"], weather_code : [3, 61],
                temperature_2m_max : [15.5, 12], temperature_2m_min : [7.4, 6], wind_speed_10m_max : [20, 35],
            },
        },
    );
    const hava = await havaDurumuGetir("İzmir");
    expect(hava).toMatchObject({sehir : "İzmir", sicaklik : 15, nem : 70, ruzgar : 12});
    expect(hava.gunler.map((gun) => gun.gun)).toEqual(["Bugün", "Çarşamba"]);
    expect(sahteFetch.mock.calls[0][0]).toContain("name=%C4%B0zmir");
    expect(sahteFetch.mock.calls[1][0]).toContain("latitude=38.4&longitude=27.1");
});

test("bulunamayan şehirde anlaşılır hata verir", async () => {
    cevapVer({});
    await expect(havaDurumuGetir("xyz")).rejects.toThrow('"xyz" bulunamadı.');
});

test("hava kodu ve av notu", () => {
    expect([0, 2, 3, 45, 61, 73, 81, 95].map((kod) => havaAciklamasi(kod).metin)).toEqual(
        ["Açık", "Parçalı bulutlu", "Kapalı", "Sisli", "Yağmurlu", "Karlı", "Sağanak yağışlı", "Fırtınalı"]);
    expect([[10, 0], [25, 0], [45, 0], [5, 95]].map(([r, k]) => avUygunlugu(r, k).seviye)).toEqual(
        ["success", "warning", "danger", "danger"]);
});
