import React, {useState} from 'react'
import useTheme from "@/hooks/useTheme";
import type {TarihSeciciProps} from "./TarihSecici";

// "2026-12-19" biçimi (tarayıcının tarih kutusu bunu kullanır)
const gunYaz = (zaman : number) => {
    const tarih = new Date(zaman);
    const iki = (sayi : number) => String(sayi).padStart(2, "0");
    return `${tarih.getFullYear()}-${iki(tarih.getMonth() + 1)}-${iki(tarih.getDate())}`;
};

const TarihSecici = ({tarih, onDegistir} : TarihSeciciProps) => {
    const {colors, isDarkMode} = useTheme();
    const [bugun] = useState(() => gunYaz(Date.now()));
    return (
        <input
            type="date"
            aria-label="Av tarihi"
            value={gunYaz(tarih)}
            max={bugun}
            onChange={(olay) => {
                if(olay.target.value) onDegistir(new Date(`${olay.target.value}T12:00:00`).getTime());
            }}
            style={{
                boxSizing : "border-box",
                width : "100%",
                padding : 12,
                fontSize : 16,
                borderRadius : 16,
                border : `2px solid ${colors.border}`,
                backgroundColor : colors.backgrounds.input,
                color : colors.text,
                colorScheme : isDarkMode ? "dark" : "light",
            }}
        />
    )
}
export default TarihSecici
