const fs = require("fs");

const deleteRequest = (req, res) => {
  /* console.log("Delete istek atıldı!!!"); */
  console.log("REQ.URL:", req.url);
  //* URL'nin temel kısmını (sondaki parametre hariç) path değişkenine aktar.
  const path = req.url.substring(0, req.url.lastIndexOf("/"));
  //* En sondaki id parametresini de değişkene aktar.
  const id = req.url.split("/")[3];

  //*
  if (path === "/api/movies" && id) {
    //* Bütün filmleri alalım.
    // FIX: JSON string -> diziye çevir
    const movies = JSON.parse(fs.readFileSync("./data/movies.json", "utf-8"));

    //* Bizden istenen id parametresine sahip film var mı bakacağız.
    // FIX: id tipini sayıya çevirip öyle karşılaştır

    const found = movies.find((item) => item.id == id);

    //* Eğer bulunan eleman yoksa hata döndür.
    if (!found) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Silmek istediğiniz film bulunamadı!!!");
    }

    //* Eğer silmek istenen film varsa, o filmi movies'den çıkart.
    const filtred = movies.filter((item) => item.id !== id);

    //* Filtrelenmiş (istenmeyen elemanlar çıkarılmış) dizimizi tekrar movies.json'a yazmamız lazım.
    fs.writeFileSync("./data/movies.json", JSON.stringify(filtred));

    //* Client'a cevap göndereceğiz.
    // FIX: 204 (No Content) statüsünde body gönderilmez → 200 ile mesaj dön
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Film başarıyla silindi!!");
  }

  // FIX: "ID belirtiniz" kontrolü yalnızca doğru path için anlamlı
  if (path === "/api/movies" && !id) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Silmek istediğiniz filmin ID'sini belirtiniz!!!");
  }
  res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
  return res.end("Geçersiz istek attınız.");
};

module.exports = deleteRequest;
