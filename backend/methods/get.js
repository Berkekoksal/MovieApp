const fs = require("fs");

/* //* Önce JSON verisini okuyoruz.
const movieJson = fs.readFileSync("./data/movies.json", "utf-8"); */

/* //* JSON verisini projemizde direkt kullanamadığımız için önce düz Javascript formatına çevirmeliyiz.
const movieData = JSON.parse(movieJson);
 */
const getRequest = (req, res) => {
  /* const resData = JSON.stringify(movieData); */
  console.log("req.url:", req.url);
  //* URL'i "/" lara göre parçala ve 3. elementş (id'yi) al.
  const id = req.url.split("/")[3];
  //* URL'nin başından en son "/" kullanılan yere kadar ki kısmı al ve eğer bu kısım "/api/movies" ' e eşitse o zaman isteğin filmlere atıldığını anlayacağız.
  const path = req.url.slice(0, 11);

  console.log("path değeri:", path);

  //* URL'nin sonundaki parametrenin değerini al.

  console.log(req.url);
  const param = req.url.split("=").pop().toLowerCase();
  console.log("param değeri:", param);

  //* CRUD => CREATE (OLUŞTURMA)  READ (OKUMA)  UPDATE (GÜNCELLEME)  DELETE (SİLME)
  //*          POST                GET           PUT/PATCH            DELETE

  //* Eğer id verilirse istek yukarıdaki bloğa düşmez çünkü req.url formatı /api/movies/12 tarzındadır.
  //* Bu durumda da yapmamız gereken en sondaki / 'dan önceki kısmı alıp ona göre cevap vermektir.

  // FIX: Koşulu düzelt (başta "/" eksik ve eşitlik mantıksızdı).
  if (path === "/api/movies" && id) {
    //* Eğer en son / 'dan önceki kısım /api/movies ise ve id değerimiz de varsa o zaman sadece o id'ye sahip filmi göndermemiz gerekir.
    //* 1) JSON dosyasından filmleri alacağız ve Javascript okunabilir formata çevireceğiz.
    const movies = JSON.parse(fs.readFileSync("./data/movies.json", "utf-8"));

    //* Movies dizisinde atılan istekteki id ile eşleşen filmi bulacağız.

    // FIX: id UUID formatında (string) geldiği için direkt string olarak karşılaştır.
    const movie = movies.find((item) => item.id === id);
    //* find2ın içine verilen fonksiyon true döndüğü an, istenen item bulunmuştur.

    if (movie) {
      res.writeHead(200); // FIX: Content-Type
      return res.end(JSON.stringify(movie));
    }
    //* Son olarak film bulunmazsa hata göndereceğiz.
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" }); // FIX: Content-Type
    return res.end(
      JSON.stringify({
        success: false,
        message: "Aradığınız film bulunamadı!!",
      })
    );
  }
  //* Eğer temel URL'e istek atılırsa bütün filmleri alacağız.

  //* Buraya id ile istek atarsak zaten sonunda /id gibi bir değer olacağı için istediğimiz bu kısma düşmeyecek.
  // FIX: Tüm filmler için tam eşitlik kontrolü yap ("/api/movies" veya "/api/movies/").
  if (path === "/api/movies") {
    //* 1) JSON dosyasından filmleri okuyacağız.
    console.log("Filmlere istek atıldı.");
    //* Şuan JSON formatında yani direkt gönderilebilir.
    const movies = JSON.parse(fs.readFileSync("./data/movies.json", "utf-8"));
    //* Client'a cevap göndereceğiz.
    if (param && param !== "/api/movies") {
      //* Eğer parametre varsa ve "/api/movies" değilse filtreleme yapılacak.
      const filtred = movies.filter((movie) =>
        movie.title.toLowerCase().includes(param)
      );
      return res.end(JSON.stringify(filtred));
    }
    //* Eğer parametre yoksa veya "/api/movies" ise tüm filmleri göndereceğiz.
    else {
      res.writeHead(200); // FIX: Content-Type
      return res.end(JSON.stringify(movies));
    }
    //* Yol bulunamadıysa hata göndereceğiz.
    res.writeHead(404); // FIX: Content-Type
    return res.end(
      JSON.stringify({
        success: false,
        message: "Aradığınız yol bulunamadı!!!",
      })
    );
    /*  switch (path) {
    case "/api/movies":
      return res.end("Filmler kısmına istek attınız.");
    case "/api/users":
      return res.end("Kullanıcılar kısmına istek attınız.");
  } */
  }
};
module.exports = getRequest;
