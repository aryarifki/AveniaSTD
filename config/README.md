# Config Kanal

Konfigurasi kanal dan akun tinggal di sini, bukan di dalam
`styles/format-N/`, karena satu kanal bisa memakai beberapa format:
kanal `jaritangan` memakai format 1, 2, dan 4 sekaligus.

```
config/<kanal>/
├── channel.yaml     # profil narasi, VO, aturan gaya, daftar format yang dipakai
└── accounts/        # satu berkas per akun tujuan terbit
```

Format yang dipakai tiap kanal tercatat di `channel.yaml` dan di peta
`styles/README.md`. Format tanpa kanal (mis. `format-3` punya kanalnya
sendiri) tetap punya folder di `config/` sesuai nama kanalnya.
