const defaultRequest = (req, res) => {
  //* Cevabın durum kodunu belirleyelim.
  res.statusCode = 404;
  //* Cevabın içeriğini belirleyelim.
  res.write(
    JSON.stringify({ message: "Attığınız istek türünüe izin verilmiyor!!!" })
  );
  //* Cevabı göndereceğiz.
  return res.end();
};
module.exports = defaultRequest;
