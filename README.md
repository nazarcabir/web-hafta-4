# 🚀 Antigravity Task Modernization Project (MERN Stack)

Bu proje, geleneksel React ve Firebase yapısını terk ederek **Antigravity** prensiplerine uygun, yüksek performanslı ve modern bir **MERN** (MongoDB, Express, React, Node.js) mimarisine geçişin bir örneğidir.

---

## 🛠️ Kullanılan Teknolojiler (Tech Stack)

Bu proje, modern web geliştirme dünyasındaki en güçlü araçlarla donatılmıştır:

### **Frontend**
- **React (Vite)**: Hızlı ve modern kullanıcı arayüzü geliştirmek için.
- **Antigravity State Management**: Uygulamanın kalbi. Gereksiz render'ları (re-renders) sıfıra indiren, abonelik tabanlı özel bir state yönetim sistemi.
- **Vanilla CSS (Premium Styles)**: Glassmorphism, neon accent'ler ve premium karanlık tema tasarımı.
- **Lucide React**: Modern ve şık ikon kütüphanesi.
- **Axios**: Backend ile yüksek performanslı iletişim.

### **Backend**
- **Node.js & Express.js**: Ölçeklenebilir ve hızlı API mimarisi.
- **MongoDB & Mongoose**: Esnek veri depolama ve güçlü şema doğrulama (validation).
- **Dotenv**: Güvenli konfigürasyon yönetimi.
- **Cors**: Cross-origin güvenliği.

---

## ✨ Temel Özellikler

1.  **Sıfır Gereksiz Render**: Antigravity Store sayesinde, sadece değişen veri ile ilgili olan bileşenler güncellenir. Bu, özellikle büyük listelerde pürüzsüz bir performans sağlar.
2.  **Kullanıcı Bazlı Veri İzolasyonu**: Veriler `nazar cabir cabir` ID'si ile filtrelenir, böylece her kullanıcı sadece kendi görevlerini görür.
3.  **Gelişmiş CRUD ve Filtreleme**: Görevler durumlarına (status), kategorilerine veya önceliklerine göre filtrelenebilir.
4.  **Premium UI/UX**:
    *   **Dashboard**: Özet istatistikler (Toplam, Tamamlanan, Geciken).
    *   **Toast Bildirimleri**: Başarılı/Başarısız işlemler için akıcı geri bildirimler.
    *   **Modern Modallar**: Görev ekleme ve düzenleme işlemleri için cam efektli modal yapısı.
5.  **Güçlü Validasyon**: Boş görev eklenmesi hem istemci hem de sunucu tarafında engellenir.

---

## 🚀 Kurulum ve Çalıştırma

### **1. Gereksinimler**
- Node.js (v16+)
- MongoDB (Yerel veya Atlas)

### **2. Backend Kurulumu**
```bash
cd backend
npm install
```
`.env` dosyasını oluşturun:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/antigravity_tasks
```
Çalıştırın:
```bash
npm run dev
```

### **3. Frontend Kurulumu**
```bash
cd frontend
npm install
npm run dev
```
Uygulama `http://localhost:5173` adresinde çalışacaktır.

---

## 📐 Mimari Notlar
Bu projede kullanılan **Antigravity** yaklaşımı, klasik `useState` ve `useEffect` karmaşasını ortadan kaldırır. Veri akışı `store.js` içindeki merkezi observable yapısı üzerinden yönetilir ve bileşenler bu store'a özel "secici" (selector) hook'lar ile bağlanır.

---
**Geliştiren:** [Nazar Cabir](https://github.com/nazarcabir)
