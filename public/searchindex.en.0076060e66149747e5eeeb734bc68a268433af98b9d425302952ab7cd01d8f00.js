var relearn_searchindex = [
  {
    "breadcrumb": "RISC-V Indonesia \u003e Digital Logic",
    "content": "Komputer hanya mengenal dua keadaan: 0 dan 1. Dari dua simbol ini disusun sistem bilangan biner, lalu dikembangkan menjadi heksadesimal untuk memudahkan penulisan.",
    "description": "Komputer hanya mengenal dua keadaan: 0 dan 1. Dari dua simbol ini disusun sistem bilangan biner, lalu dikembangkan menjadi heksadesimal untuk memudahkan penulisan.",
    "tags": [],
    "title": "Sistem Bilangan",
    "uri": "/01-digital-logic/sistem-bilangan/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e Digital Logic",
    "content": "Gerbang logika adalah blok paling dasar dalam rangkaian digital. AND, OR, NOT, dan XOR membentuk seluruh operasi logika yang lebih kompleks.",
    "description": "Gerbang logika adalah blok paling dasar dalam rangkaian digital. AND, OR, NOT, dan XOR membentuk seluruh operasi logika yang lebih kompleks.",
    "tags": [],
    "title": "Gerbang Logika",
    "uri": "/01-digital-logic/gerbang-logika/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Bab ini membangun intuisi dasar sebelum menyentuh prosesor. Semua materi dipraktikkan langsung di simulator agar Anda terbiasa melihat bagaimana sinyal biner diolah menjadi operasi yang bermakna.",
    "description": "Bab ini membangun intuisi dasar sebelum menyentuh prosesor. Semua materi dipraktikkan langsung di simulator agar Anda terbiasa melihat bagaimana sinyal biner diolah menjadi operasi yang bermakna.",
    "tags": [],
    "title": "Digital Logic",
    "uri": "/01-digital-logic/index.html"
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
    "content": "Roadmap membangun prosesor RISC-V lengkap dengan ROM, RAM, UART, dan GPIO di FPGA hingga bisa menjalankan program.\nAda pertanyaan atau ingin berbagi progres? Gabung di forum komunitas RISC-V Indonesia.\n1. Digital Logic Mulai dari dasar logika digital di simulator. Pelajari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR, truth table, hukum De Morgan, penyederhanaan). Lanjutkan dengan merangkai blok kombinasional (multiplexer, decoder, comparator, adder/subtractor, ALU dasar), blok sekuensial (latch, flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat, word line). Di akhir tahap, Anda harus mampu merangkai dan menguji blok digital dasar.\n2. Arsitektur Pelajari RV32I dari sisi programmer: register x0–x31 (x0 = 0), PC 32-bit, memori byte-addressable little-endian, alignment, serta sign/zero extension. Pahami encoding format R, I, S, B, U, J (opcode, funct3, funct7, immediate) dan instruksi intinya (aritmetika, logika, shift, load/store, branch, JAL/JALR, LUI/AUIPC, ECALL/EBREAK, FENCE, CSR). Praktikkan Assembly dengan label, loop, subroutine, stack frame, dan ABI memakai GNU Assembler, objdump, serta objcopy untuk menghasilkan .hex/.mem, lalu jalankan dan telusuri di simulator.\n3. Microarchitecture Rangkai CPU RV32I single-cycle dan SoC mini di Logisim Evolution. Bangun datapath (PC, instruction memory, register file 32×32-bit, immediate generator, ALU, branch comparator, next-PC dengan pembersihan LSB JALR, writeback, CSR file) beserta control unit (decoder, main control unit, tabel control signal). Tambahkan memory map, address decoder, ROM, RAM, byte enable, MMIO GPIO LED, dan UART stub. Muat program .hex ke ROM, jalankan, lalu amati hasilnya di LED atau UART.\n4. HDL Pelajari dasar Verilog/SystemVerilog untuk menulis rancangan yang bisa disintesis: module, port, wire/reg, logic, parameter, bit slicing, operator, dan instantiation. Terapkan logika kombinasional (always_comb / always @(*), hindari inferred latch) serta sekuensial (always_ff / always @(posedge clk), reset, blocking vs non-blocking). Buat testbench dengan stimulus dan waveform, lalu pisahkan kode synthesizable dari kode simulasi.\n5. RTL Design Implementasikan CPU RV32I dan SoC dari Logisim ke RTL yang sinkron dan siap sintesis. Fokus pada perilaku sinkron (PC, register file 2 read + 1 write, load/store dengan byte enable, alignment, sign extension, CSR) serta lengkapi SoC dengan bus interconnect, boot ROM, RAM berlatensi baca sinkron, MMIO GPIO, dan UART TX/RX + baud rate generator. Verifikasi menggunakan self-checking testbench (Icarus Verilog/Verilator), lint/elaboration check, dan program uji .hex/.mem di boot ROM.\n6. FPGA Bawa SoC ke papan FPGA. Pahami alur LUT, flip-flop, BRAM, sintesis, place \u0026 route, bitstream, dan JTAG; atur pin/clock constraint (XDC/SDC) serta baca laporan Static Timing Analysis. Setelah bitstream diunggah, uji LED GPIO dan UART melalui program Assembly yang mengakses MMIO, lalu lakukan debug dengan LED, UART, atau ILA/logic analyzer.\n7. Bare-Metal Jalankan aplikasi bare-metal di atas SoC. Susun linker script sesuai memory map untuk section .text, .rodata, .data, .bss, lalu jalani alur as/gcc → ld → objcopy dan verifikasi dengan objdump. Tulis CRT0 (reset vector, inisialisasi sp, salin .data dari ROM ke RAM, bersihkan .bss, lompat ke main). Terakhir, praktikkan periferal yang sudah aktif: Blink LED, baca tombol/switch, echo UART polling, cetak \"Hello RISC-V\", command parser sederhana, dan printf minimal.",
    "description": "Roadmap membangun prosesor RISC-V lengkap dengan ROM, RAM, UART, dan GPIO di FPGA hingga bisa menjalankan program.\nAda pertanyaan atau ingin berbagi progres? Gabung di forum komunitas RISC-V Indonesia.\n1. Digital Logic Mulai dari dasar logika digital di simulator. Pelajari sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement) dan gerbang logika (AND, OR, NOT, XOR, truth table, hukum De Morgan, penyederhanaan). Lanjutkan dengan merangkai blok kombinasional (multiplexer, decoder, comparator, adder/subtractor, ALU dasar), blok sekuensial (latch, flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat, word line). Di akhir tahap, Anda harus mampu merangkai dan menguji blok digital dasar.",
    "sections": [
      {
        "id": "1-digital-logic",
        "start": 202,
        "title": "1. Digital Logic"
      },
      {
        "id": "2-arsitektur",
        "start": 755,
        "title": "2. Arsitektur"
      },
      {
        "id": "3-microarchitecture",
        "start": 1304,
        "title": "3. Microarchitecture"
      },
      {
        "id": "4-hdl",
        "start": 1799,
        "title": "4. HDL"
      },
      {
        "id": "5-rtl-design",
        "start": 2240,
        "title": "5. RTL Design"
      },
      {
        "id": "6-fpga",
        "start": 2738,
        "title": "6. FPGA"
      },
      {
        "id": "7-bare-metal",
        "start": 3087,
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
