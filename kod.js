//Döviz Hesaplama
const dolarHesapla = para => para / 35;
 function calistir() {
 const p = Number(document.getElementById("price").value);
 const sonuc = dolarHesapla(p);
 document.getElementById("dolarSonuc").textContent = "Sonuç: " + sonuc + " Dolar";
}

//KDV Hesaplama
const hesaplaKdv = fiyat => fiyat*1.20 ;
function calistir() {
    const p = Number(document.getElementById("price").value);
    const sonuc = hesaplaKdv(p);
    document.getElementById("kdvliSonuc").textContent = "KDV dahil fiyat: " + sonuc;
}

//İndirim Hesaplama
const indirimHesapla = fiyat => fiyat * 0.80;
function indirimCalistir() {
  const p = Number(document.getElementById("indirimFiyat").value);
  const indirim = p * 0.20;
  const sonuc = indirimHesapla(p);
  document.getElementById("indirimSonuc").textContent = "İndirim miktarı: " + indirim + " TL - Ödenecek tutar: " + sonuc + " TL";
}

//
const yakitMaliyetiHesapla = mesafe => (mesafe / 100) * 6 * 45;
function yakitCalistir() {
    const m = Number(document.getElementById("mesafe").value);
    const sonuc = yakitMaliyetiHesapla(m);
    const litre = (m / 100) * 6;
     document.getElementById("yakitSonuc").textContent =
     "Yakıt ihtiyacı: " + litre + " litre - Toplam maliyet: " + sonuc + " TL";
}

// Fatura Hesaplama
const faturaHesapla = tuketim => tuketim * 2;
function faturaCalistir() {
    const t = Number(document.getElementById("elektrik").value);
    const sonuc = faturaHesapla(t);
    document.getElementById("faturaSonuc").textContent = "Fatura: " + sonuc + " TL";
    if (t > 250) {
     document.getElementById("faturaDurum").textContent = "Yüksek elektrik tüketimi!";
    } else {
     document.getElementById("faturaDurum").textContent = "Elektrik tüketiminiz normal.";
    }
}

// Kargo Hesaplama
const kargoHesapla = tutar => {
    if (tutar >= 1000) { return 0; }
    else if (tutar >= 500) {return 50;}
    else { return 100; }
};
function kargoCalistir() {
    const t = Number(document.getElementById("sepet").value);
    const kargo = kargoHesapla(t);
    const sonuc = t + kargo;
  document.getElementById("kargoSonuc").textContent ="Kargo ücreti: " + kargo + " TL - Toplam: " + sonuc + " TL";
}

// Otopark  Hesaplama
const otoparkHesapla = saat => {
    if (saat <= 2) {return 50;}
    else if (saat <= 5) { return 100;}
    else if (saat <= 10) {return 150;  }
    else {return 200;}
};
function otoparkCalistir() {
    const s = Number(document.getElementById("saat").value);
    const sonuc = otoparkHesapla(s);
  document.getElementById("otoparkSonuc").textContent ="Ödenecek tutar: " + sonuc + " TL";
}

// İnternet Hesaplama
const kalanInternet = kullanilan => 100 - kullanilan;
const kullanimDurumu = kullanilan => {const oran = kullanilan;
    if (oran < 80) {return "İnternet kullanımınız normal.";}
    else if (oran < 100) {return "Paketiniz bitmek üzere.";}
    else { return "İnternet paketiniz tükendi."; }
};
function internetCalistir() {
    const k = Number(document.getElementById("internet").value);
    const kalan = kalanInternet(k);
    const durum = kullanimDurumu(k);
    document.getElementById("internetSonuc").textContent ="Kalan internet: " + kalan + " GB - " + durum;
}

// Taksi Ücreti Hesaplama
const taksiUcretiHesapla = km => {
    let sonuc = 40 + (km * 25);
    if (sonuc < 120) { sonuc = 120;  } return sonuc;
};
function taksiCalistir() {
    const km = Number(document.getElementById("mesafeTaksi").value);
    const sonuc = taksiUcretiHesapla(km);
    document.getElementById("taksiSonuc").textContent ="Hesaplanan ücret: " + sonuc + " TL";
}

function restoranCalistir() {
    const hesap = Number(document.getElementById("hesap").value);
    const oran = Number(document.getElementById("oran").value);
    const kisi = Number(document.getElementById("kisi").value);
    if (kisi <= 0) {
    document.getElementById("restoranSonuc").textContent =
     "Hatalı kişi sayısı!";return; }
    const bahsis = bahsisHesapla(hesap, oran);
    const toplam = toplamHesap(hesap, bahsis);
    const sonuc = kisiBasi(toplam, kisi);
    document.getElementById("restoranSonuc").textContent =
     "Bahşiş: " + bahsis + " TL - Toplam: " + toplam + " TL - Kişi başı: " + sonuc + " TL";
}
