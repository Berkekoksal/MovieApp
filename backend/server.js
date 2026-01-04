const http = require("http");
const fs = require("fs");
const getRequest = require("./methods/get");
const deleteRequest = require("./methods/delete");
const postRequest = require("./methods/post");
const optionsRequest = require("./methods/options");

//* 1) Önce sunucuyu oluştur.
const server = http.createServer((req, res) => {
  //* CORS Hatalarını engelleme
  res.setHeader("Access-Control-Allow-Origin", "*");
  /*  console.log("Istek Geldi!",);  */
  //* Gelen isteğin methoduna göre farklı cevaplar göndereceğiz.
  console.log("Istek Türü:", req.method);
  switch (req.method) {
    case "GET":
      return getRequest(req, res);
    /*     console.log("Sunucuya GET türünde istek atıldı.");
      return res.end("GET Türünde istek attınız."); */
    case "POST":
      /* console.log("Sunucuya POST türünde istek atıldı."); */
      /* return res.end("POST Türünde istek attınız."); */
      return postRequest(req, res);
    case "DELETE":
      /*  console.log("Sunucuya DELETE türünde istek atıldı."); */
      return deleteRequest(req, res);
    case "OPTIONS":
      /*   console.log("Sunucuya OPTIONS türünde istek atıldı.");
      return res.end("OPTIONS Türünde istek attınız."); */
      return optionsRequest(req, res);
    default:
      /* console.log(
        "Sunucuya izin verilmeyen " + req.method + " methoduyla istek atıldı."
      );
      return res.end("Sunucu bu istek methoduna izin vermiyor."); */
      return deleteRequest(req, res);
  }
  return res.end("Sunucumuza Hoşgeldiniz. Fullstack Movie App");
});
//* 2) Oluşturduğumuz sunucuyu ayağa kaldır.
const port = 4090;
server.listen(port, () => {
  console.log(`Sunucu ${port} portuna gelen istekleri dinlemeye başladı.`);
});
