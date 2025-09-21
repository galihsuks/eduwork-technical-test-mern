module.exports = {
    users: [
        {
            us_name: "Ali bin Suharto",
            us_password: "ali123",
            us_email: "ali@gmail.com",
            us_phone_number: "081758258123",
            us_address: "Jl. Mawar No.23 Jonggrangan, Klaten Utara",
        },
        {
            us_name: "Budi Santoso",
            us_password: "budi123",
            us_email: "budi@gmail.com",
            us_phone_number: "081234567891",
            us_address: "Jl. Melati No.5 Jakarta",
        },
        {
            us_name: "Citra Dewi",
            us_password: "citra123",
            us_email: "citra@gmail.com",
            us_phone_number: "081345678912",
            us_address: "Jl. Anggrek No.10 Bandung",
        },
        {
            us_name: "Dedi Pratama",
            us_password: "dedi123",
            us_email: "dedi@gmail.com",
            us_phone_number: "081456789123",
            us_address: "Jl. Kenanga No.15 Surabaya",
        },
        {
            us_name: "Eka Wulandari",
            us_password: "eka123",
            us_email: "eka@gmail.com",
            us_phone_number: "081567891234",
            us_address: "Jl. Mawar Putih No.2 Yogyakarta",
        },
        {
            us_name: "Fajar Hidayat",
            us_password: "fajar123",
            us_email: "fajar@gmail.com",
            us_phone_number: "081678912345",
            us_address: "Jl. Dahlia No.20 Semarang",
        },
        {
            us_name: "Gita Anggraini",
            us_password: "gita123",
            us_email: "gita@gmail.com",
            us_phone_number: "081789123456",
            us_address: "Jl. Cempaka No.30 Solo",
        },
        {
            us_name: "Hendra Wijaya",
            us_password: "hendra123",
            us_email: "hendra@gmail.com",
            us_phone_number: "081891234567",
            us_address: "Jl. Teratai No.8 Malang",
        },
        {
            us_name: "Indah Permata",
            us_password: "indah123",
            us_email: "indah@gmail.com",
            us_phone_number: "081912345678",
            us_address: "Jl. Flamboyan No.12 Medan",
        },
        {
            us_name: "Joko Susanto",
            us_password: "joko123",
            us_email: "joko@gmail.com",
            us_phone_number: "082123456789",
            us_address: "Jl. Merpati No.1 Bekasi",
        },
    ],

    categories: [
        { ct_code: "001", ct_name: "Sport" },
        { ct_code: "002", ct_name: "Islamic" },
        { ct_code: "003", ct_name: "Electronics" },
        { ct_code: "004", ct_name: "Fashion" },
        { ct_code: "005", ct_name: "Books" },
        { ct_code: "006", ct_name: "Furniture" },
        { ct_code: "007", ct_name: "Toys" },
        { ct_code: "008", ct_name: "Groceries" },
        { ct_code: "009", ct_name: "Health" },
        { ct_code: "010", ct_name: "Beauty" },
    ],

    products: [
        // Sport (001)
        {
            pd_code: "001-0001",
            pd_ct_id: "001",
            pd_name: "Jersey Liverpool",
            pd_price: 250000,
        },
        {
            pd_code: "001-0002",
            pd_ct_id: "001",
            pd_name: "Bola Futsal",
            pd_price: 150000,
        },
        {
            pd_code: "001-0003",
            pd_ct_id: "001",
            pd_name: "Sepatu Running",
            pd_price: 450000,
        },
        {
            pd_code: "001-0004",
            pd_ct_id: "001",
            pd_name: "Raket Badminton",
            pd_price: 300000,
        },
        {
            pd_code: "001-0005",
            pd_ct_id: "001",
            pd_name: "Sarung Tangan Gym",
            pd_price: 100000,
        },

        // Islamic (002)
        {
            pd_code: "002-0001",
            pd_ct_id: "002",
            pd_name: "Sarung Wadimor",
            pd_price: 140000,
        },
        {
            pd_code: "002-0002",
            pd_ct_id: "002",
            pd_name: "Al-Quran Terjemahan",
            pd_price: 200000,
        },
        {
            pd_code: "002-0003",
            pd_ct_id: "002",
            pd_name: "Peci Hitam",
            pd_price: 50000,
        },
        {
            pd_code: "002-0004",
            pd_ct_id: "002",
            pd_name: "Mukena Putih",
            pd_price: 175000,
        },
        {
            pd_code: "002-0005",
            pd_ct_id: "002",
            pd_name: "Tasbih Kayu",
            pd_price: 25000,
        },

        // Electronics (003)
        {
            pd_code: "003-0001",
            pd_ct_id: "003",
            pd_name: "Headphone",
            pd_price: 350000,
        },
        {
            pd_code: "003-0002",
            pd_ct_id: "003",
            pd_name: "Keyboard Mechanical",
            pd_price: 600000,
        },
        {
            pd_code: "003-0003",
            pd_ct_id: "003",
            pd_name: "Mouse Wireless",
            pd_price: 200000,
        },
        {
            pd_code: "003-0004",
            pd_ct_id: "003",
            pd_name: "Monitor 24 inch",
            pd_price: 1500000,
        },
        {
            pd_code: "003-0005",
            pd_ct_id: "003",
            pd_name: "Smartwatch",
            pd_price: 1200000,
        },

        // Fashion (004)
        {
            pd_code: "004-0001",
            pd_ct_id: "004",
            pd_name: "Kaos Polos",
            pd_price: 75000,
        },
        {
            pd_code: "004-0002",
            pd_ct_id: "004",
            pd_name: "Celana Jeans",
            pd_price: 250000,
        },
        {
            pd_code: "004-0003",
            pd_ct_id: "004",
            pd_name: "Jaket Hoodie",
            pd_price: 300000,
        },
        {
            pd_code: "004-0004",
            pd_ct_id: "004",
            pd_name: "Sepatu Sneakers",
            pd_price: 500000,
        },
        {
            pd_code: "004-0005",
            pd_ct_id: "004",
            pd_name: "Topi Baseball",
            pd_price: 60000,
        },

        // Books (005)
        {
            pd_code: "005-0001",
            pd_ct_id: "005",
            pd_name: "Novel Filosofi Kopi",
            pd_price: 80000,
        },
        {
            pd_code: "005-0002",
            pd_ct_id: "005",
            pd_name: "Buku Pemrograman JS",
            pd_price: 150000,
        },
        {
            pd_code: "005-0003",
            pd_ct_id: "005",
            pd_name: "Ensiklopedia Anak",
            pd_price: 200000,
        },
        {
            pd_code: "005-0004",
            pd_ct_id: "005",
            pd_name: "Komik Naruto",
            pd_price: 40000,
        },
        {
            pd_code: "005-0005",
            pd_ct_id: "005",
            pd_name: "Majalah Sains",
            pd_price: 50000,
        },

        // Furniture (006)
        {
            pd_code: "006-0001",
            pd_ct_id: "006",
            pd_name: "Meja Belajar",
            pd_price: 700000,
        },
        {
            pd_code: "006-0002",
            pd_ct_id: "006",
            pd_name: "Kursi Kantor",
            pd_price: 600000,
        },
        {
            pd_code: "006-0003",
            pd_ct_id: "006",
            pd_name: "Lemari Pakaian",
            pd_price: 1200000,
        },
        {
            pd_code: "006-0004",
            pd_ct_id: "006",
            pd_name: "Rak Buku",
            pd_price: 400000,
        },
        {
            pd_code: "006-0005",
            pd_ct_id: "006",
            pd_name: "Sofa Minimalis",
            pd_price: 2500000,
        },

        // Toys (007)
        {
            pd_code: "007-0001",
            pd_ct_id: "007",
            pd_name: "Boneka Teddy",
            pd_price: 90000,
        },
        {
            pd_code: "007-0002",
            pd_ct_id: "007",
            pd_name: "Mobil Remote",
            pd_price: 200000,
        },
        {
            pd_code: "007-0003",
            pd_ct_id: "007",
            pd_name: "Lego Set",
            pd_price: 450000,
        },
        {
            pd_code: "007-0004",
            pd_ct_id: "007",
            pd_name: "Puzzle Kayu",
            pd_price: 80000,
        },
        {
            pd_code: "007-0005",
            pd_ct_id: "007",
            pd_name: "Drone Mini",
            pd_price: 600000,
        },

        // Groceries (008)
        {
            pd_code: "008-0001",
            pd_ct_id: "008",
            pd_name: "Beras 5kg",
            pd_price: 65000,
        },
        {
            pd_code: "008-0002",
            pd_ct_id: "008",
            pd_name: "Minyak Goreng 2L",
            pd_price: 40000,
        },
        {
            pd_code: "008-0003",
            pd_ct_id: "008",
            pd_name: "Gula Pasir 1kg",
            pd_price: 15000,
        },
        {
            pd_code: "008-0004",
            pd_ct_id: "008",
            pd_name: "Susu Bubuk",
            pd_price: 75000,
        },
        {
            pd_code: "008-0005",
            pd_ct_id: "008",
            pd_name: "Teh Celup",
            pd_price: 20000,
        },

        // Health (009)
        {
            pd_code: "009-0001",
            pd_ct_id: "009",
            pd_name: "Vitamin C",
            pd_price: 50000,
        },
        {
            pd_code: "009-0002",
            pd_ct_id: "009",
            pd_name: "Obat Batuk",
            pd_price: 25000,
        },
        {
            pd_code: "009-0003",
            pd_ct_id: "009",
            pd_name: "Masker Medis 50pcs",
            pd_price: 30000,
        },
        {
            pd_code: "009-0004",
            pd_ct_id: "009",
            pd_name: "Hand Sanitizer",
            pd_price: 20000,
        },
        {
            pd_code: "009-0005",
            pd_ct_id: "009",
            pd_name: "First Aid Kit",
            pd_price: 100000,
        },

        // Beauty (010)
        {
            pd_code: "010-0001",
            pd_ct_id: "010",
            pd_name: "Lipstick",
            pd_price: 120000,
        },
        {
            pd_code: "010-0002",
            pd_ct_id: "010",
            pd_name: "Bedak Tabur",
            pd_price: 80000,
        },
        {
            pd_code: "010-0003",
            pd_ct_id: "010",
            pd_name: "Masker Wajah",
            pd_price: 30000,
        },
        {
            pd_code: "010-0004",
            pd_ct_id: "010",
            pd_name: "Serum Wajah",
            pd_price: 200000,
        },
        {
            pd_code: "010-0005",
            pd_ct_id: "010",
            pd_name: "Sampo Herbal",
            pd_price: 60000,
        },
    ],

    orders: [
        { or_pd_id: "001-0001", or_amount: 2 },
        { or_pd_id: "002-0001", or_amount: 1 },
        { or_pd_id: "003-0003", or_amount: 3 },
        { or_pd_id: "004-0002", or_amount: 2 },
        { or_pd_id: "005-0004", or_amount: 5 },
        { or_pd_id: "006-0001", or_amount: 1 },
        { or_pd_id: "007-0005", or_amount: 1 },
        { or_pd_id: "008-0002", or_amount: 4 },
        { or_pd_id: "009-0003", or_amount: 2 },
        { or_pd_id: "010-0004", or_amount: 1 },
    ],
};
