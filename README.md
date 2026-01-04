# Fullstack Movie App

Fullstack bir film yönetim uygulaması. React ve Node.js kullanılarak geliştirilmiştir.

## 🎬 Özellikler

- Film listeleme ve görüntüleme
- Yeni film ekleme
- Film detaylarını görüntüleme
- Film silme
- Film arama
- Modern ve responsive tasarım

## 🛠️ Teknolojiler

### Backend
- **Node.js** - Sunucu tarafı runtime
- **HTTP Server** - Native Node.js HTTP modülü
- **Body Parser** - Request body parsing
- **Nodemon** - Geliştirme için otomatik yeniden başlatma

### Frontend
- **React 19** - UI kütüphanesi
- **Vite** - Build tool ve dev server
- **React Router** - Sayfa yönlendirme
- **React Query (TanStack Query)** - Veri yönetimi ve caching
- **Axios** - HTTP istekleri
- **Tailwind CSS** - Styling
- **React Icons** - İkonlar
- **React Toastify** - Bildirimler

## 📁 Proje Yapısı

```
.
├── backend/
│   ├── data/
│   │   └── movies.json          # Film verileri
│   ├── methods/
│   │   ├── get.js               # GET istekleri
│   │   ├── post.js              # POST istekleri
│   │   ├── delete.js            # DELETE istekleri
│   │   ├── options.js           # OPTIONS istekleri
│   │   └── default.js           # Varsayılan handler
│   ├── utils/
│   │   └── bodyParser.js        # Body parser utility
│   ├── server.js                # Ana sunucu dosyası
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx        # Header bileşeni
    │   │   ├── Hero.jsx          # Hero section
    │   │   ├── MovieCard.jsx     # Film kartı
    │   │   ├── InputField.jsx    # Input alanı
    │   │   ├── ListField.jsx     # Liste alanı
    │   │   ├── DeleteButton.jsx  # Silme butonu
    │   │   ├── Loader.jsx        # Yükleniyor göstergesi
    │   │   └── Error.jsx         # Hata bileşeni
    │   ├── pages/
    │   │   ├── MainPage.jsx      # Ana sayfa
    │   │   ├── CreatePage.jsx    # Film ekleme sayfası
    │   │   └── DetailPage.jsx   # Film detay sayfası
    │   ├── utils/
    │   │   ├── api.js            # API yapılandırması
    │   │   └── constants.js      # Sabitler
    │   ├── App.jsx               # Ana uygulama bileşeni
    │   └── main.jsx              # Giriş noktası
    └── package.json
```

## 🚀 Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn

### Backend Kurulumu

```bash
cd backend
npm install
npm start
```

Backend sunucusu `http://localhost:4090` adresinde çalışacaktır.

### Frontend Kurulumu

```bash
cd frontend
npm install
npm run dev
```

Frontend uygulaması `http://localhost:5173` adresinde çalışacaktır (Vite varsayılan portu).

## 📡 API Endpoints

### GET /api/movies
Tüm filmleri getirir. Query parametresi ile arama yapılabilir.

**Query Parametreleri:**
- `query` (opsiyonel): Film arama sorgusu

**Örnek:**
```
GET /api/movies?query=avengers
```

### GET /api/movies/:id
Belirli bir filmin detaylarını getirir.

**Örnek:**
```
GET /api/movies/1bc38e79-4e59-4b28-a1f6-d9692920c551
```

### POST /api/movies
Yeni bir film ekler.

**Request Body:**
```json
{
  "title": "Film Adı",
  "year": "2024",
  "genre": ["Aksiyon", "Drama"],
  "rating": "8.5",
  "description": "Film açıklaması",
  "director": "Yönetmen Adı",
  "cast": ["Oyuncu 1", "Oyuncu 2"],
  "duration": "2s 15dk",
  "language": "Türkçe"
}
```

### DELETE /api/movies/:id
Belirli bir filmi siler.

**Örnek:**
```
DELETE /api/movies/1bc38e79-4e59-4b28-a1f6-d9692920c551
```

## 🎨 Kullanım

1. Ana sayfada tüm filmler listelenir
2. Arama kutusu ile filmler arasında arama yapabilirsiniz
3. "Yeni Film Ekle" butonu ile yeni film ekleyebilirsiniz
4. Film kartlarına tıklayarak detay sayfasına gidebilirsiniz
5. Detay sayfasından filmi silebilirsiniz

## 👤 Yazar

**Kadir Berke Köksal**

## 📝 Lisans

ISC

# MovieApp
