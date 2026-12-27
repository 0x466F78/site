---
title: 'Microarchitecture'
weight: 30
---

Rangkai CPU RV32I *single-cycle* dan SoC mini di Logisim Evolution. Bangun *datapath* (`PC`, *instruction memory*, *register file* 32×32-bit, *immediate generator*, ALU, *branch comparator*, *next-PC*, *writeback*) beserta *control unit* (decoder, *main control unit*, tabel *control signal*). Tambahkan *memory map*, *address decoder*, ROM, RAM, GPIO LED, dan UART TX sederhana. Muat program `.hex` ke ROM, jalankan, dan amati hasilnya di LED atau UART.
