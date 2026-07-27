CREATE TYPE "article_status" AS ENUM('draft', 'published');--> statement-breakpoint
CREATE TABLE "articles" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"slug" text NOT NULL UNIQUE,
	"excerpt" text NOT NULL,
	"content" text NOT NULL,
	"image_url" text NOT NULL,
	"category_id" integer NOT NULL,
	"author_name" text NOT NULL,
	"status" "article_status" DEFAULT 'draft'::"article_status" NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bookmarks" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"article_id" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "categories" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"slug" text NOT NULL UNIQUE,
	"color" text DEFAULT '#d94f2b' NOT NULL
);
--> statement-breakpoint
CREATE INDEX "articles_status_idx" ON "articles" ("status");--> statement-breakpoint
CREATE INDEX "articles_category_idx" ON "articles" ("category_id");--> statement-breakpoint
CREATE INDEX "articles_published_at_idx" ON "articles" ("published_at");--> statement-breakpoint
CREATE UNIQUE INDEX "bookmarks_user_article_idx" ON "bookmarks" ("user_id","article_id");--> statement-breakpoint
CREATE INDEX "bookmarks_user_idx" ON "bookmarks" ("user_id");--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_category_id_categories_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id");--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_article_id_articles_id_fkey" FOREIGN KEY ("article_id") REFERENCES "articles"("id") ON DELETE CASCADE;
--> statement-breakpoint
INSERT INTO "categories" ("name", "slug", "color") VALUES
('Nasional', 'nasional', '#cf3f2e'),
('Ekonomi', 'ekonomi', '#b57a20'),
('Teknologi', 'teknologi', '#245d6b'),
('Gaya Hidup', 'gaya-hidup', '#87546b'),
('Dunia', 'dunia', '#3f5d3a');
--> statement-breakpoint
INSERT INTO "articles" ("title", "slug", "excerpt", "content", "image_url", "category_id", "author_name", "status", "is_featured", "published_at") VALUES
('Kota-Kota Menata Ulang Ruang Publik untuk Warga', 'kota-menata-ulang-ruang-publik', 'Trotoar, taman, dan transportasi terhubung menjadi pusat strategi baru untuk membuat kota lebih manusiawi.', 'Pagi belum benar-benar ramai ketika jalur pejalan kaki di pusat kota mulai dipenuhi pekerja, pelajar, dan pedagang kecil. Pemandangan itu menjadi tanda perubahan cara pemerintah daerah melihat ruang publik: bukan lagi sekadar pelengkap, melainkan infrastruktur sosial.\n\nSejumlah kota mulai menghubungkan taman, halte, sekolah, dan pusat ekonomi lokal dalam satu jaringan yang nyaman ditempuh dengan berjalan kaki. Pendekatan ini dinilai membantu mengurangi kemacetan sekaligus membuka ruang interaksi yang selama ini hilang.\n\nTantangan berikutnya adalah menjaga konsistensi. Ruang yang baik membutuhkan perawatan, rasa aman, dan keterlibatan warga agar tidak berhenti sebagai proyek sesaat.', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=85', 1, 'Nadia Prameswari', 'published', true, '2026-07-27T08:30:00Z'),
('Gelombang Baru Usaha Lokal Tumbuh dari Kolaborasi', 'gelombang-baru-usaha-lokal', 'Pelaku usaha kecil membangun rantai pasok bersama untuk bertahan dan berkembang di tengah perubahan pasar.', 'Di balik etalase toko-toko kecil, ada model kerja baru yang mulai terbentuk. Para pemilik usaha berbagi akses pemasok, ruang produksi, hingga kanal distribusi agar biaya dapat ditekan tanpa mengorbankan kualitas.\n\nKolaborasi membuat mereka lebih tangguh menghadapi naik-turunnya permintaan. Produk lokal juga semakin mudah menjangkau konsumen baru melalui pasar digital dan agenda komunitas.\n\nPengamat melihat tren ini sebagai bentuk ekonomi yang lebih lentur. Pertumbuhan tidak hanya dihitung dari skala, tetapi juga dari seberapa kuat hubungan antarpelaku di dalam ekosistemnya.', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85', 2, 'Raka Mahendra', 'published', false, '2026-07-27T06:15:00Z'),
('Kecerdasan Buatan Masuk ke Ruang Kelas secara Bertahap', 'ai-masuk-ruang-kelas', 'Sekolah menguji penggunaan AI sebagai alat bantu belajar, sambil menyusun batas yang menjaga proses berpikir siswa.', 'Penggunaan kecerdasan buatan di sekolah bergerak dari percobaan individual menuju kebijakan yang lebih terarah. Guru memakainya untuk menyiapkan variasi latihan, sementara siswa dibimbing untuk memeriksa kembali setiap jawaban yang dihasilkan mesin.\n\nFokus utama bukan pada seberapa cepat tugas selesai, melainkan bagaimana teknologi memperkaya pertanyaan. Literasi sumber, privasi data, dan kemampuan mengenali bias menjadi bagian penting dari pembelajaran.\n\nPara pendidik sepakat bahwa teknologi tidak menggantikan hubungan di ruang kelas. Peran guru justru semakin penting untuk memberi konteks dan membangun rasa ingin tahu.', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85', 3, 'Alya Sasmita', 'published', false, '2026-07-26T15:40:00Z'),
('Mengapa Kebiasaan Membaca Pelan Kembali Diminati', 'membaca-pelan-kembali-diminati', 'Di tengah arus informasi cepat, semakin banyak orang menyediakan waktu khusus untuk membaca tanpa distraksi.', 'Klub baca kecil bermunculan dengan satu kesepakatan sederhana: satu jam tanpa notifikasi. Anggotanya datang membawa buku masing-masing, membaca dalam diam, lalu bertukar cerita setelahnya.\n\nKebiasaan membaca pelan dipandang sebagai cara untuk mengembalikan perhatian yang terpecah. Bukan soal menuntaskan sebanyak mungkin halaman, melainkan memberi ruang bagi gagasan untuk tinggal lebih lama.\n\nPraktik sederhana ini juga membentuk komunitas. Percakapan yang muncul terasa lebih dalam karena bermula dari pengalaman membaca yang benar-benar hadir.', 'https://images.unsplash.com/photo-1512820790803-83ca734da7942?auto=format&fit=crop&w=1400&q=85', 4, 'Dimas Ardianto', 'published', false, '2026-07-26T11:20:00Z'),
('Negara Pesisir Memperkuat Kerja Sama Iklim Regional', 'negara-pesisir-kerja-sama-iklim', 'Pertukaran data dan pembiayaan adaptasi menjadi agenda utama negara-negara yang menghadapi kenaikan muka laut.', 'Negara-negara pesisir memperluas kerja sama untuk merespons dampak perubahan iklim yang semakin nyata. Sistem peringatan dini dan data cuaca kini dibagikan lintas batas agar respons bencana dapat dilakukan lebih cepat.\n\nPembiayaan adaptasi masih menjadi persoalan besar. Banyak proyek perlindungan pantai membutuhkan investasi jangka panjang yang sulit ditanggung satu negara saja.\n\nForum regional mendorong skema bersama yang melibatkan pemerintah, lembaga pembangunan, dan masyarakat lokal. Keberhasilan program akan sangat bergantung pada keterbukaan data dan akuntabilitas penggunaan dana.', 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85', 5, 'Maya Anindita', 'published', false, '2026-07-25T14:00:00Z'),
('Pasar Tradisional Berubah Tanpa Kehilangan Karakter', 'pasar-tradisional-berubah', 'Digitalisasi pembayaran dan perbaikan tata ruang membantu pasar lama menjangkau generasi pembeli baru.', 'Aroma rempah dan suara tawar-menawar tetap menjadi denyut pasar, tetapi cara transaksi mulai berubah. Pedagang memasang kode pembayaran digital di samping timbangan dan daftar harga.\n\nPerubahan berlangsung berdampingan dengan pembenahan sanitasi, pencahayaan, dan jalur pengunjung. Tujuannya bukan mengubah pasar menjadi pusat belanja modern, melainkan membuat pengalaman berbelanja lebih nyaman.\n\nPedagang menilai pendampingan menjadi faktor penting. Teknologi baru hanya berguna jika mudah dipakai dan benar-benar menjawab kebutuhan harian mereka.', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1400&q=85', 2, 'Bagas Wicaksono', 'published', false, '2026-07-25T08:10:00Z');
