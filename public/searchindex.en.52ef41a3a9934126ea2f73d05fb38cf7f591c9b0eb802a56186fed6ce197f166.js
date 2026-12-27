var relearn_searchindex = [
  {
    "breadcrumb": "RISC-V Indonesia \u003e 1. Digital Logic",
    "content": "Komputer hanya mengenal dua keadaan: 0 dan 1. Dari dua simbol ini disusun sistem bilangan biner, lalu dikembangkan menjadi oktal, desimal, dan heksadesimal untuk memudahkan penulisan.\nSaat merancang prosesor, Anda juga perlu memahami bilangan bertanda. Bilangan negatif umumnya direpresentasikan dengan two’s complement, yang memungkinkan penjumlahan dan pengurangan memakai rangkaian yang sama. Pahami juga sign extension dan zero extension saat memperlebar bit.",
    "description": "Komputer hanya mengenal dua keadaan: 0 dan 1. Dari dua simbol ini disusun sistem bilangan biner, lalu dikembangkan menjadi oktal, desimal, dan heksadesimal untuk memudahkan penulisan.\nSaat merancang prosesor, Anda juga perlu memahami bilangan bertanda. Bilangan negatif umumnya direpresentasikan dengan two’s complement, yang memungkinkan penjumlahan dan pengurangan memakai rangkaian yang sama. Pahami juga sign extension dan zero extension saat memperlebar bit.",
    "tags": [],
    "title": "Sistem Bilangan",
    "uri": "/01-digital-logic/sistem-bilangan/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia \u003e 1. Digital Logic",
    "content": "Gerbang logika adalah blok paling dasar dalam rangkaian digital. AND, OR, NOT, dan XOR membentuk seluruh operasi logika yang lebih kompleks.\nBiasakan membaca truth table, menerapkan hukum De Morgan, dan menyederhanakan ekspresi logika. Dengan memahami penyederhanaan, rangkaian yang Anda buat nanti menjadi lebih kecil dan efisien.",
    "description": "Gerbang logika adalah blok paling dasar dalam rangkaian digital. AND, OR, NOT, dan XOR membentuk seluruh operasi logika yang lebih kompleks.\nBiasakan membaca truth table, menerapkan hukum De Morgan, dan menyederhanakan ekspresi logika. Dengan memahami penyederhanaan, rangkaian yang Anda buat nanti menjadi lebih kecil dan efisien.",
    "tags": [],
    "title": "Gerbang Logika",
    "uri": "/01-digital-logic/gerbang-logika/index.html"
  },
  {
    "breadcrumb": "RISC-V Indonesia",
    "content": "Bab ini membangun intuisi dasar sebelum menyentuh prosesor. Semua materi dipraktikkan langsung di simulator agar Anda terbiasa melihat bagaimana sinyal biner diolah menjadi operasi yang bermakna.\nPilih sub-materi di sidebar untuk mulai belajar.\nSiap lanjut jika Bisa menjelaskan two’s complement dan sign extension dengan kata sendiri. Bisa merangkai serta menguji adder dan multiplexer di simulator. Memahami perbedaan latch dan flip-flop.",
    "description": "Dasar logika digital di simulator: dari sistem bilangan hingga memori dasar.",
    "sections": [
      {
        "id": "siap-lanjut-jika",
        "start": 245,
        "title": "Siap lanjut jika"
      }
    ],
    "tags": [],
    "title": "1. Digital Logic",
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
    "content": "Roadmap membangun prosesor RISC-V lengkap dengan ROM, RAM, UART, dan GPIO di FPGA hingga menjalankan program bare-metal.\nAda pertanyaan atau ingin berbagi progres? Gabung di forum komunitas RISC-V Indonesia\n1. Digital Logic Kuasai dasar logika digital di simulator: sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement), gerbang logika (AND, OR, NOT, XOR, truth table, De Morgan, penyederhanaan), blok kombinasional (multiplexer, decoder, comparator, adder/subtractor, ALU dasar), blok sekuensial (latch, flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat, word line). Fokusnya: mampu merangkai dan menguji blok digital dasar.\n2. Arsitektur RV32I Pelajari RV32I dari sisi programmer: register x0–x31 (x0 = 0), PC 32-bit, memori byte-addressable little-endian, alignment, dan sign/zero extension. Pahami encoding format R, I, S, B, U, J (opcode, funct3, funct7, immediate), lalu instruksi inti (aritmetika, logika, shift, load/store, branch, JAL/JALR, LUI/AUIPC, ECALL/EBREAK, FENCE, CSR). Praktikkan Assembly dengan label, loop, subroutine, stack frame, ABI, GNU Assembler, objdump, dan objcopy sampai menghasilkan .hex/.mem, lalu jalankan dan telusuri di simulator.\n3. Microarchitecture Rangkai CPU RV32I single-cycle dan SoC mini di Logisim Evolution. Susun datapath (PC, instruction memory, register file 32×32-bit, immediate generator, ALU, branch comparator, next-PC dengan pembersihan LSB JALR, writeback, CSR file, system instruction) dan control unit (decoder, main control unit, tabel control signal, kontrol CSR). Tambahkan memory map, address decoder, ROM, RAM, byte enable, MMIO GPIO LED, dan UART stub; muat program .hex ke ROM lalu amati hasilnya di LED atau UART.\n4. HDL Terjemahkan rancangan blok digital ke Verilog/SystemVerilog: module, port, wire/reg, logic, parameter, bit slicing, operator, dan instantiation. Tulis logika kombinasional (always_comb / always @(*), hindari inferred latch) dan sekuensial (always_ff / always @(posedge clk), reset, blocking vs non-blocking). Buat testbench dengan stimulus dan waveform, serta pisahkan kode synthesizable dari kode simulasi.\n5. RTL Design Implementasikan ulang rancangan Logisim menjadi RTL yang bersih dan siap sintesis. Untuk core: PC sinkron, register file 2 read + 1 write, immediate generator, ALU, control/decoder, branch/next-PC, load/store dengan byte enable, alignment, sign extension, CSR, dan system instruction. Untuk SoC: bus interconnect, memory map, boot ROM, RAM berlatensi baca sinkron, MMIO GPIO, serta UART TX/RX dan baud rate generator. Verifikasi dengan self-checking testbench (Icarus Verilog/Verilator), lint/elaboration check, dan program .hex/.mem di boot ROM.\n6. FPGA Bawa SoC ke papan FPGA. Pahami alur LUT, flip-flop, BRAM, sintesis, place \u0026 route, bitstream, dan JTAG; atur pin/clock constraint (XDC/SDC) serta baca laporan Static Timing Analysis. Setelah bitstream diunduh, uji LED GPIO dan UART dengan program Assembly yang mengakses MMIO, lalu debug memakai LED/GPIO, UART, atau ILA/logic analyzer.\n7. Bare-Metal Terakhir, jalankan aplikasi bare-metal di atas SoC. Susun linker script sesuai memory map untuk section .text, .rodata, .data, .bss; jalani alur as/gcc → ld → objcopy dan cek dengan objdump. Tulis CRT0 (reset vector, inisialisasi sp, salin .data dari ROM ke RAM, bersihkan .bss, lompat ke main). Setelah itu gunakan periferal yang sudah diverifikasi: Blink LED, baca tombol/switch, echo UART polling, cetak \"Hello RISC-V\", command parser sederhana, dan printf minimal.",
    "description": "Roadmap membangun prosesor RISC-V lengkap dengan ROM, RAM, UART, dan GPIO di FPGA hingga menjalankan program bare-metal.\nAda pertanyaan atau ingin berbagi progres? Gabung di forum komunitas RISC-V Indonesia\n1. Digital Logic Kuasai dasar logika digital di simulator: sistem bilangan (biner, desimal, heksadesimal, signed/unsigned, two’s complement), gerbang logika (AND, OR, NOT, XOR, truth table, De Morgan, penyederhanaan), blok kombinasional (multiplexer, decoder, comparator, adder/subtractor, ALU dasar), blok sekuensial (latch, flip-flop, register, counter), serta konsep memori dasar (ROM, RAM, register file, alamat, word line). Fokusnya: mampu merangkai dan menguji blok digital dasar.",
    "sections": [
      {
        "id": "1-digital-logic",
        "start": 207,
        "title": "1. Digital Logic"
      },
      {
        "id": "2-arsitektur-rv32i",
        "start": 694,
        "title": "2. Arsitektur RV32I"
      },
      {
        "id": "3-microarchitecture",
        "start": 1234,
        "title": "3. Microarchitecture"
      },
      {
        "id": "4-hdl",
        "start": 1746,
        "title": "4. HDL"
      },
      {
        "id": "5-rtl-design",
        "start": 2161,
        "title": "5. RTL Design"
      },
      {
        "id": "6-fpga",
        "start": 2722,
        "title": "6. FPGA"
      },
      {
        "id": "7-bare-metal",
        "start": 3067,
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
