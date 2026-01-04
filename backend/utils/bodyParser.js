//* İstediğimiz body kısmındaki veriye erişebilmek için parçalanmış halde gelen bütün 
//* chunkları (parçaları) birleştirmemiz gerekir ve sonrasında çağrılan yere return etmemiz 
//* (geri döndürmemiz) gerekir.
const bodyParser = (req) => {
  return new Promise((resolve, reject) => {
    try {
      let body = "";
      //* Frontend den body'nin her parçası geldiğinde bu parçayı al ve yukarıdaki body stringinin sonuna ekle.
      req.on("data", (chunk) => {
        //* body'nin sonuna chunk (parçayı) ekle.
        body += chunk;
      });
      //* Eklemeler bitince JSON verisini JS'e çevireceğiz.
      req.on("end", () => {
        //* Fonksiyonun çağırıldığı yere body'i return et.
        resolve(JSON.parse(body));
      });
    } catch (error) {
      reject(error);
    }
  });
};
module.exports = bodyParser;
