+++
title = 'PDK 55 nm'
date = '2026-12-22T12:00:00+07:00'
draft = false
+++

ICS55 adalah PDK open source untuk proses CMOS 55 nm. Paket ini dikembangkan ICsprout bersama College of Integrated Circuits Zhejiang University, lalu dikelola tim ECOS dari Institute of Computing Technology, Chinese Academy of Sciences, dan dirilis Oktober 2025. PDK sendiri adalah kumpulan aturan desain, model transistor, standard cell library, dan data teknis yang dipakai software EDA untuk merancang chip. Dengan ICS55, kampus, laboratorium, dan komunitas mendapat jalur lengkap dari desain sampai tapeout di lini produksi ICsprout.

Sebelumnya, PDK terbuka yang umum dipakai komunitas berada di kisaran 130–180 nm, seperti SKY130 dan GF180MCU. Kehadiran 55 nm memperbesar kepadatan integrasi, sehingga lebih banyak komponen bisa ditempatkan pada area chip yang sebanding. Pilihan ini relevan untuk IoT, edge computing, dan AI yang mengejar efisiensi energi. Namun 55 nm juga membawa tantangan routing yang lebih padat dan timing yang lebih sensitif, jadi hasil akhir tetap bergantung pada kualitas desain.

Hingga akhir 2026, ICS55 sudah masuk tahap implementasi. Putaran tapeout pertama selesai dan beberapa chip berhasil bring-up, mencakup prosesor, SoC, memori, PLL, pengendali antarmuka, dan akselerator AI. ECOS T1 memverifikasi PLL untuk perkalian dan pembagian frekuensi, sementara SRAM Compiler mendukung hingga 640 Kbit dan ROM Compiler hingga 1 Mbit. Di jalur produksi, Run 0 tuntas, Run 1 sudah dikirim, dan Run 2 sudah diajukan.

Dampaknya bagi RISC-V terlihat langsung di silikon. YSYX-8 memakai inti One Student One Chip dengan RV32E, ECOS T1 memakai inti CL1 dengan RV32IMC, VexRiscv MCU mendukung RV32IM dengan pipeline lima tahap, akselerator AI memakai PicoRV32 RV32I, dan SC32 adalah inti kontrol RISC-V rancangan komunitas dengan target 50 MHz. Desain-desain ini sudah melewati sintesis, place and route, tapeout, lalu diuji di chip fisik.

Meski begitu, ICS55 masih berstatus preview release dan belum lulus pengujian silikon penuh serta sertifikasi reliabilitas. Penggunaannya untuk produksi massal komersial dilarang, dan untuk waktu yang bisa diperkirakan PDK ini hanya mendukung tapeout uji skala kecil untuk pengembangan talenta dan riset akademik. Posisinya jelas: fondasi eksperimen RISC-V di 55 nm, bukan pengganti proses komersial.