var relearn_searchindex = [
  {
    "breadcrumb": "RISC-V Indonesia \u003e HDL",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Dasar Verilog",
    "uri": "/4-hdl/verilog/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Architecture",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Encoding",
    "uri": "/2-arsitektur/encoding/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Digital Logic",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Number System",
    "uri": "/1-digital-logic/number-system/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Microarchitecture",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Single-Cycle",
    "uri": "/3-microarchitecture/single-cycle/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e FPGA",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Synthesis",
    "uri": "/6-fpga/synthesis/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e RTL Design",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Verifikasi",
    "uri": "/5-rtl-design/verifikasi/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Pelajari dasar logika digital di simulator. Mulai dari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR). Lanjut ke blok kombinasional (multiplexer, decoder, adder/subtractor), serta blok sekuensial (flip-flop, register, counter).",
    "description": "Pelajari dasar logika digital di simulator. Mulai dari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR). Lanjut ke blok kombinasional (multiplexer, decoder, adder/subtractor), serta blok sekuensial (flip-flop, register, counter).",
    "tags": [],
    "title": "Digital Logic",
    "uri": "/1-digital-logic/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Pelajari RV32I dari sisi programmer: register x0–x31 (x0 = 0), PC 32-bit, memori byte-addressable little-endian, serta format instruksi R, I, S, B, U, J (opcode, funct3, funct7, immediate). Pahami instruksi inti: aritmetika, logika, shift, load/store, branch, JAL/JALR, LUI/AUIPC. Praktikkan Assembly sederhana dengan label, loop, dan subroutine, lalu jalankan di simulator.",
    "description": "Pelajari RV32I dari sisi programmer: register x0–x31 (x0 = 0), PC 32-bit, memori byte-addressable little-endian, serta format instruksi R, I, S, B, U, J (opcode, funct3, funct7, immediate). Pahami instruksi inti: aritmetika, logika, shift, load/store, branch, JAL/JALR, LUI/AUIPC. Praktikkan Assembly sederhana dengan label, loop, dan subroutine, lalu jalankan di simulator.",
    "tags": [],
    "title": "Architecture",
    "uri": "/2-arsitektur/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Rangkai CPU RV32I single-cycle dan SoC mini di Logisim Evolution. Bangun datapath (PC, instruction memory, register file 32×32-bit, immediate generator, ALU, branch comparator, next-PC, writeback) beserta control unit (decoder, main control unit, tabel control signal). Tambahkan memory map, address decoder, ROM, RAM, GPIO LED, dan UART TX sederhana. Muat program .hex ke ROM, jalankan, dan amati hasilnya di LED atau UART.",
    "description": "Rangkai CPU RV32I single-cycle dan SoC mini di Logisim Evolution. Bangun datapath (PC, instruction memory, register file 32×32-bit, immediate generator, ALU, branch comparator, next-PC, writeback) beserta control unit (decoder, main control unit, tabel control signal). Tambahkan memory map, address decoder, ROM, RAM, GPIO LED, dan UART TX sederhana. Muat program .hex ke ROM, jalankan, dan amati hasilnya di LED atau UART.",
    "tags": [],
    "title": "Microarchitecture",
    "uri": "/3-microarchitecture/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Pelajari dasar Verilog untuk rancangan yang bisa disintesis: module, port, wire/reg, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (assign / always @(*)) serta sekuensial (always @(posedge clk), reset). Buat testbench sederhana dengan stimulus dan waveform.",
    "description": "Pelajari dasar Verilog untuk rancangan yang bisa disintesis: module, port, wire/reg, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (assign / always @(*)) serta sekuensial (always @(posedge clk), reset). Buat testbench sederhana dengan stimulus dan waveform.",
    "tags": [],
    "title": "HDL",
    "uri": "/4-hdl/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Implementasikan CPU RV32I dan SoC dari Logisim ke Verilog yang sinkron dan siap sintesis. Fokus pada PC, register file (2 read + 1 write), load/store, dan sign extension. Lengkapi SoC dengan ROM, RAM, GPIO, dan UART TX. Verifikasi menggunakan testbench sederhana dan program uji .hex di boot ROM.",
    "description": "Implementasikan CPU RV32I dan SoC dari Logisim ke Verilog yang sinkron dan siap sintesis. Fokus pada PC, register file (2 read + 1 write), load/store, dan sign extension. Lengkapi SoC dengan ROM, RAM, GPIO, dan UART TX. Verifikasi menggunakan testbench sederhana dan program uji .hex di boot ROM.",
    "tags": [],
    "title": "RTL Design",
    "uri": "/5-rtl-design/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Bawa SoC ke papan FPGA. Pahami alur dasar: sintesis, place \u0026 route, bitstream, dan JTAG; atur pin constraint dan clock constraint sederhana. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO.",
    "description": "Bawa SoC ke papan FPGA. Pahami alur dasar: sintesis, place \u0026 route, bitstream, dan JTAG; atur pin constraint dan clock constraint sederhana. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO.",
    "tags": [],
    "title": "FPGA",
    "uri": "/6-fpga/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Categories",
    "uri": "/categories/index.html"
  },
  {
    "breadcrumb": "",
    "content": "Dokumentasi ini menyediakan roadmap belajar bertahap untuk pemula yang ingin merancang dan membangun prosesor RISC-V, dari dasar hingga dapat menjalankan program pada FPGA.\nRoadmap disusun berurutan. Setiap tahap merupakan prasyarat untuk tahap berikutnya dan ditutup dengan target praktis yang jelas.\nCakupan roadmap sengaja dibuat ramping: hanya materi inti yang benar-benar diperlukan pemula. Topik lanjutan tidak dimasukkan sebelum dibutuhkan.\nDokumentasi ini masih dalam tahap pengembangan. Materi yang tersedia saat ini masih berupa placeholder karena struktur, arah, dan desain dokumentasi sedang ditinjau.\nUntuk sumber belajar, diskusi, dan berbagi progres, bergabunglah ke komunitas melalui Forum RISC-V Indonesia.",
    "description": "Dokumentasi ini menyediakan roadmap belajar bertahap untuk pemula yang ingin merancang dan membangun prosesor RISC-V, dari dasar hingga dapat menjalankan program pada FPGA.\nRoadmap disusun berurutan. Setiap tahap merupakan prasyarat untuk tahap berikutnya dan ditutup dengan target praktis yang jelas.\nCakupan roadmap sengaja dibuat ramping: hanya materi inti yang benar-benar diperlukan pemula. Topik lanjutan tidak dimasukkan sebelum dibutuhkan.\nDokumentasi ini masih dalam tahap pengembangan. Materi yang tersedia saat ini masih berupa placeholder karena struktur, arah, dan desain dokumentasi sedang ditinjau.",
    "tags": [],
    "title": "RISC-V Indonesia",
    "uri": "/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Tags",
    "uri": "/tags/index.html"
  }
]
