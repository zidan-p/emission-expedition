### Fixransomware APP
aplikasi pemrosesan decrypt file terinfeksi ransomware. 

#### Instalasi
sebelum menginstall aplikasi ini, pastikan menyediakan persyaratan berikut untuk menjalankannya
- nodejs 18.20.4 atau sekitarnya
- mongodb 
- onesender whatsapp service (https://onesender.net/)
- email SMTP
- yarn sebagai package manager

> untuk requirement whatsapp, email dan mongodb dapat diganti sesuai kebutuhan. setiap repository dan contract untuk service sudah tersedia

langkah-langkah penginstalan
1. pergi ke root project server (./packages/server)
2. buat file `.env` dari salinan `.env.example`. buat di directory (./packages/server/env)
3. isi semua field env tersebut
4. pergi ke root project view (./packages/view)
5. buat file `.env` dari salinan `.env.example`. dapat dibuat di root directort view
6. isi semua field env tersebut
7. pergi ke halaman root project
8. instal dependency project ini `yarn install`
8. mulai dev mode server `yarn server:dev`
9. mulai dev mode view `yarn view:dev`


