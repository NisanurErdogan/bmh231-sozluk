let kavramlar = [];

const kartlarAlani = document.getElementById("kartlar");
const durum = document.getElementById("durum");
const sayac = document.getElementById("sayac");
const aramaKutusu = document.getElementById("arama");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    durum.textContent = "";
    kartlariCiz(kavramlar);
  } catch (hata) {
    durum.textContent = "Kavramlar yüklenemedi: " + hata.message;
  }
}

function kartlariCiz(liste) {
  kartlarAlani.textContent = "";

  if (liste.length === 0) {
    sayac.textContent = "Aramanıza uygun kavram yok.";
    return;
  }
  sayac.textContent = liste.length + " kavram gösteriliyor";

  for (const k of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = k.terim + " ";
    const ing = document.createElement("span");
    ing.className = "ingilizce";
    ing.textContent = "(" + k.ingilizce + ")";
    baslik.appendChild(ing);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + k.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = k.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const kalin = document.createElement("strong");
    kalin.textContent = "Örnek:";
    ornek.append(kalin, " " + k.ornek);

    kart.append(baslik, etiket, tanim, ornek);
    kartlarAlani.appendChild(kart);
  }
}

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter(function (k) {
    return (
      k.terim.toLocaleLowerCase("tr").includes(aranan) ||
      k.tanim.toLocaleLowerCase("tr").includes(aranan)
    );
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

kavramlariYukle();