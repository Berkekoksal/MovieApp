const bodyParser = require("../utils/bodyParser");
const crypto = require("crypto");
const fs = require("fs");

//* Body'nin içinde olması gereken verileri tutmamız lazım.
const keys = [
  "title",
  "year",
  "language",
  "rating",
  "description",
  "duration",
  "director",
];

const postRequest = async (req, res) => {
  /* return res.end("Post isteği attınız."); */
  //* req.body => direkt erişilemez çünkü body tek bir nesne değil parça parça yollanan veriler bütünüdür.

  if (req.url === "/api/movies") {
    //* Parça parça gelen body'i birleştir.
    const body = await bodyParser(req);
    //* Gelen veriyi kontrol et.
    console.log(body);

    if (!body.genre.length > 0 || !body.cast.length > 0) {
      return res.end("Genre ve Cast değerleri boş olamaz!!!");
    }

    const eksikKeyler = keys.filter((key) => !body[key]);
    if (eksikKeyler.length > 0) {
      eksikKeyler.join(",");
      res.end(
        `${eksikKey} değeri boş bırakılamaz , Zorunlu alanları lütfen giriniz!!!`
      );
      return;
    }

    //* Kaydedeceğimiz veriye id ekleyeceğiz.
    body.id = crypto.randomUUID();
    //* JSON dosyasından verileri alacağız.
    let data = fs.readFileSync("./data/movies.json", "utf-8");
    //* JSON'dan JavaScript okunabilir formata çevireceğiz.
    data = JSON.parse(data);
    //* Mevcut filmlerin üstüne yeni fimlmi ekleyeceğiz.
    data.push(body);
    //* JSON dosyasına güncelle (yeni diziyi üzerine yazacağız.)
    fs.writeFileSync("./data/movies.json", JSON.stringify(data));
    //* Client'a cevap göndereceğiz.
    res.writeHead(201);
    return res.end(JSON.stringify(body));

    /*   const eksikKey = keys.find((key) => !body[key]);
    if (eksikKey) {
      res.end(
        `${eksikKey} değeri boş bırakılamaz , Zorunlu alanları lütfen giriniz!!!`
      );
      return;
    } */
    /*   if (keys.some((key) => !body[key])) {
      res.end("Zorunlu alanları lütfen giriniz!!!");
      return;
    } */
  }
  return res.end(
    "Geçersiz bir yola POST isteği attınız, Lütfen kontrol ediniz!!!"
  );
};
module.exports = postRequest;
