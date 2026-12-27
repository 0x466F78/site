var relearn_searchindex = [
  {
    "breadcrumb": "RISC-V Indonesia \u003e Digital Logic",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/1-digital-logic/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Architecture",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/2-arsitektur/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Microarchitecture",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/3-microarchitecture/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Verilog HDL",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/4-hdl/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e RTL Design",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/5-rtl-design/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e FPGA",
    "content": "",
    "description": "",
    "tags": [],
    "title": "Introduction",
    "uri": "/6-fpga/introduction/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Pelajari dasar logika digital di simulator. Mulai dari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR). Lanjut ke blok kombinasional (multiplexer, decoder, adder/subtractor), blok sekuensial (flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat).",
    "description": "Pelajari dasar logika digital di simulator. Mulai dari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR). Lanjut ke blok kombinasional (multiplexer, decoder, adder/subtractor), blok sekuensial (flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat).",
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
    "content": "Bawa SoC ke papan FPGA. Pahami alur dasar: sintesis, place \u0026 route, bitstream, dan JTAG; atur pin constraint dan clock constraint sederhana. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO.",
    "description": "Bawa SoC ke papan FPGA. Pahami alur dasar: sintesis, place \u0026 route, bitstream, dan JTAG; atur pin constraint dan clock constraint sederhana. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO.",
    "tags": [],
    "title": "FPGA",
    "uri": "/6-fpga/index.html"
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
    "content": "Pelajari dasar Verilog untuk rancangan yang bisa disintesis: module, port, wire/reg, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (assign / always @(*)) serta sekuensial (always @(posedge clk), reset). Buat testbench sederhana dengan stimulus dan waveform.",
    "description": "Pelajari dasar Verilog untuk rancangan yang bisa disintesis: module, port, wire/reg, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (assign / always @(*)) serta sekuensial (always @(posedge clk), reset). Buat testbench sederhana dengan stimulus dan waveform.",
    "tags": [],
    "title": "Verilog HDL",
    "uri": "/4-hdl/index.html"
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
    "content": "Roadmap ini adalah panduan belajar bertahap untuk pemula yang ingin merancang dan membangun prosesor RISC-V dari dasar hingga bisa menjalankan program di FPGA. Setiap tahap menjadi prasyarat tahap berikutnya dan diakhiri dengan target praktis yang jelas.\nFokus roadmap ini sengaja dibuat ramping: hanya materi inti yang benar-benar diperlukan pemula, tanpa topik berat yang belum perlu. Gunakan GitHub untuk menyimpan proyek, dan bergabunglah di forum RISC-V Indonesia untuk bertanya atau berbagi progres.\n1. Digital Logic Pelajari dasar logika digital di simulator. Mulai dari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR). Lanjut ke blok kombinasional (multiplexer, decoder, adder/subtractor), blok sekuensial (flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat).\n2. Arsitecture Pelajari RV32I dari sisi programmer: register x0–x31 (x0 = 0), PC 32-bit, memori byte-addressable little-endian, serta format instruksi R, I, S, B, U, J (opcode, funct3, funct7, immediate). Pahami instruksi inti: aritmetika, logika, shift, load/store, branch, JAL/JALR, LUI/AUIPC. Praktikkan Assembly sederhana dengan label, loop, dan subroutine, lalu jalankan di simulator.\n3. Microarchitecture Rangkai CPU RV32I single-cycle dan SoC mini di Logisim Evolution. Bangun datapath (PC, instruction memory, register file 32×32-bit, immediate generator, ALU, branch comparator, next-PC, writeback) beserta control unit (decoder, main control unit, tabel control signal). Tambahkan memory map, address decoder, ROM, RAM, GPIO LED, dan UART TX sederhana. Muat program .hex ke ROM, jalankan, dan amati hasilnya di LED atau UART.\n4. Verilog HDL Pelajari dasar Verilog untuk rancangan yang bisa disintesis: module, port, wire/reg, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (assign / always @(*)) serta sekuensial (always @(posedge clk), reset). Buat testbench sederhana dengan stimulus dan waveform.\n5. RTL Design Implementasikan CPU RV32I dan SoC dari Logisim ke Verilog yang sinkron dan siap sintesis. Fokus pada PC, register file (2 read + 1 write), load/store, dan sign extension. Lengkapi SoC dengan ROM, RAM, GPIO, dan UART TX. Verifikasi menggunakan testbench sederhana dan program uji .hex di boot ROM.\n6. FPGA Bawa SoC ke papan FPGA. Pahami alur dasar: sintesis, place \u0026 route, bitstream, dan JTAG; atur pin constraint dan clock constraint sederhana. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO.\n7. Bare-Metal Jalankan aplikasi bare-metal di atas SoC. Susun linker script sederhana sesuai memory map, lalu jalani alur as/gcc → ld → objcopy. Praktikkan periferal yang sudah aktif: Blink LED, baca tombol/switch, echo UART polling, dan cetak \"Hello RISC-V\".",
    "description": "Roadmap ini adalah panduan belajar bertahap untuk pemula yang ingin merancang dan membangun prosesor RISC-V dari dasar hingga bisa menjalankan program di FPGA. Setiap tahap menjadi prasyarat tahap berikutnya dan diakhiri dengan target praktis yang jelas.\nFokus roadmap ini sengaja dibuat ramping: hanya materi inti yang benar-benar diperlukan pemula, tanpa topik berat yang belum perlu. Gunakan GitHub untuk menyimpan proyek, dan bergabunglah di forum RISC-V Indonesia untuk bertanya atau berbagi progres.",
    "sections": [
      {
        "id": "1-digital-logic",
        "start": 506,
        "title": "1. Digital Logic"
      },
      {
        "id": "2-arsitecture",
        "start": 880,
        "title": "2. Arsitecture"
      },
      {
        "id": "3-microarchitecture",
        "start": 1270,
        "title": "3. Microarchitecture"
      },
      {
        "id": "4-verilog-hdl",
        "start": 1716,
        "title": "4. Verilog HDL"
      },
      {
        "id": "5-rtl-design",
        "start": 2026,
        "title": "5. RTL Design"
      },
      {
        "id": "6-fpga",
        "start": 2337,
        "title": "6. FPGA"
      },
      {
        "id": "7-bare-metal",
        "start": 2582,
        "title": "7. Bare-Metal"
      }
    ],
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
