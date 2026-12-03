window.VXL_CHEATSHEET = [
  {
    "title": "1. Thanh ghi 8086 dưới góc nhìn C++ (Struct & Union)",
    "description": "Người mới học Assembly hay bị rối bởi AX, AH, AL. Thực chất AX là một biến 16-bit (uint16_t), trong đó AH là 8 bit cao và AL là 8 bit thấp. Đổi AL hoặc AH là đổi trực tiếp bên trong AX!",
    "cppCode": "#include <cstdint>\n\n// Mô phỏng thanh ghi AX của 8086 bằng C++:\nunion Reg16 {\n    uint16_t full;      // AX (16-bit)\n    struct {\n        uint8_t low;    // AL (8 bit thấp: bit 0..7)\n        uint8_t high;   // AH (8 bit cao: bit 8..15)\n    } part;\n};\n\nint main() {\n    Reg16 AX;\n    AX.full = 0x1234;   // MOV AX, 1234h -> AH = 0x12, AL = 0x34\n    AX.part.low = 0xFF; // MOV AL, 0FFh  -> AX tự động thành 0x12FF\n    return 0;\n}",
    "rows": [
      { "asm": "AX (AH : AL)", "cpp": "uint16_t ax; (ah = ax >> 8, al = ax & 0xFF)", "meaning": "Thanh ghi tích lũy (Accumulator) — hay dùng cho nhân/chia/I/O" },
      { "asm": "BX (BH : BL)", "cpp": "uint16_t bx; (thường làm con trỏ nền *bx)", "meaning": "Thanh ghi cơ sở (Base) — hay nằm trong ngoặc [BX]" },
      { "asm": "CX (CH : CL)", "cpp": "uint16_t cx; (biến đếm vòng lặp for)", "meaning": "Thanh ghi đếm (Count) — LOOP tự giảm CX, dịch bit nhiều lần dùng CL" },
      { "asm": "DX (DH : DL)", "cpp": "uint16_t dx; (chứa phần cao khi nhân/chia)", "meaning": "Thanh ghi dữ liệu (Data) — chứa địa chỉ cổng I/O > 255" },
      { "asm": "SI, DI, BP, SP", "cpp": "uint16_t* (con trỏ chỉ số và ngăn xếp)", "meaning": "SI/DI: chỉ số mảng; BP: trỏ khung stack; SP: đỉnh stack" },
      { "asm": "CS, DS, SS, ES", "cpp": "Thanh ghi đoạn 16-bit (Segment)", "meaning": "Địa chỉ vật lý 20-bit = Segment * 16 + Offset (dịch trái 4 bit rồi cộng)" }
    ]
  },
  {
    "title": "2. Quy tắc vàng: Đoạn mặc định & Little-Endian",
    "description": "Hai bẫy làm sai nhiều câu nhất trong đề thi Vi xử lý: (1) Dùng BP trong [BP+...] thì mặc định đi với SS, còn BX/SI/DI đi với DS; (2) Máy x86 lưu Little-Endian: byte thấp nằm ở địa chỉ nhỏ trước.",
    "cppCode": "uint8_t mem[8] = {0x00, 0x5A, 0x47, 0xC1, 0x50, 0x1A, 0xB8, 0x90};\n// Đọc 16-bit (MOV AX, [6]) từ mem[6] và mem[7]:\n// Byte thấp (AL) lấy ở địa chỉ nhỏ hơn (mem[6] = 0xB8)\n// Byte cao  (AH) lấy ở địa chỉ lớn hơn (mem[7] = 0x90)\nuint16_t ax = mem[6] | (mem[7] << 8); // ax = 0x90B8 (KHÔNG phải 0xB890!)",
    "rows": [
      { "asm": "[BX], [SI], [DI]", "cpp": "DS:offset -> vật lý = DS * 16 + offset", "meaning": "Mặc định truy cập Data Segment (DS)" },
      { "asm": "[BP], [BP+SI], [BP+DI]", "cpp": "SS:offset -> vật lý = SS * 16 + offset", "meaning": "Có BP mặc định truy cập Stack Segment (SS)!" },
      { "asm": "PUSH X / POP X", "cpp": "sp -= 2; mem16[sp] = X; / X = mem16[sp]; sp += 2;", "meaning": "Ngăn xếp mọc ngược từ địa chỉ cao xuống thấp" }
    ]
  },
  {
    "title": "3. Thanh ghi Cờ (Flags) & Lệnh nhảy (Jump)",
    "description": "Trong C++, bạn viết if (a == b). Trong Assembly, CPU tách làm 2 bước: Bước 1 là CMP/TEST/ADD... để bật các biến boolean (Cờ), Bước 2 là lệnh nhảy JE/JNE/JA/JG đọc các biến cờ đó.",
    "cppCode": "// Assembly: CMP AL, BL  rồi  JE NHAN\n// Trong đầu CPU chạy giống C++:\nuint8_t tmp = al - bl;        // Không lưu kết quả, chỉ cập nhật cờ:\nbool ZF = (tmp == 0);         // Zero Flag: bằng 0?\nbool SF = (tmp & 0x80) != 0;  // Sign Flag: bit cao nhất = 1 (âm)?\nbool CF = (al < bl);          // Carry Flag: mượn (so sánh không dấu)?\nbool PF = (__builtin_parity(tmp & 0xFF) == 0); // Parity: số bit 1 ở byte thấp chẵn?\nif (ZF) goto NHAN;             // JE / JZ",
    "rows": [
      { "asm": "ZF (Zero Flag)", "cpp": "result == 0", "meaning": "ZF = 1 nếu kết quả bằng 0; ZF = 0 nếu khác 0" },
      { "asm": "SF (Sign Flag)", "cpp": "(signed)result < 0", "meaning": "Bản sao của bit cao nhất (MSB): SF = 1 nếu bit dấu là 1" },
      { "asm": "CF (Carry Flag)", "cpp": "Tràn số KHÔNG dấu", "meaning": "CF = 1 khi cộng có nhớ ra ngoài hoặc trừ có mượn (unsigned)" },
      { "asm": "OF (Overflow Flag)", "cpp": "Tràn số CÓ dấu", "meaning": "OF = 1 khi kết quả vượt phạm vi có dấu (vd: -128..+127 với 8-bit)" },
      { "asm": "PF (Parity Flag)", "cpp": "popcount(low_byte) % 2 == 0", "meaning": "PF = 1 nếu tổng số bit 1 trong 8 bit thấp (byte thấp) là số CHẴN" },
      { "asm": "DF (Direction Flag)", "cpp": "i++ (DF=0) hay i-- (DF=1)", "meaning": "Xác định chiều tăng/giảm của SI, DI trong lệnh chuỗi" },
      { "asm": "IF (Interrupt Flag)", "cpp": "enable_irq = true/false", "meaning": "IF = 1 cho phép ngắt che được; IF = 0 che (cấm) ngắt" },
      { "asm": "JA / JNBE (unsigned)", "cpp": "if ((uint)a > (uint)b)", "meaning": "Above = Not Below or Equal (CF=0 và ZF=0)" },
      { "asm": "JG / JNLE (signed)", "cpp": "if ((int)a > (int)b)", "meaning": "Greater = Not Less or Equal (ZF=0 và SF==OF)" }
    ]
  },
  {
    "title": "4. Bảng đối chiếu nhanh lệnh x86 sang C++",
    "description": "Dùng bảng này khi đọc code Assembly x86 (8086) ở Chương 1–4.",
    "cppCode": "// Bitwise nhanh hay gặp trong đề:\n// 1. Bật bit k:  x |= (1 << k)    <--> OR  AL, mask\n// 2. Xóa bit k:  x &= ~(1 << k)   <--> AND AL, ~mask\n// 3. Đảo bit k:  x ^= (1 << k)    <--> XOR AL, mask\n// 4. Test bit k: (x & (1 << k))   <--> TEST AL, mask (giữ nguyên AL)",
    "rows": [
      { "asm": "MOV A, B / XCHG A, B", "cpp": "a = b; / std::swap(a, b);", "meaning": "Gán giá trị / Hoán đổi giá trị" },
      { "asm": "LEA BX, arr", "cpp": "bx = &arr[0];", "meaning": "Lấy địa chỉ hiệu dụng (offset) của biến/mảng" },
      { "asm": "TEST A, B", "cpp": "update_flags(a & b);", "meaning": "AND logic không ghi đè A, chỉ cập nhật ZF, SF, PF" },
      { "asm": "CMP A, B", "cpp": "update_flags(a - b);", "meaning": "Phép trừ giả A - B, không sửa A, chỉ bật cờ" },
      { "asm": "SHL / SAL / SAR", "cpp": "x << n / (signed)x >> n", "meaning": "Dịch trái / Dịch phải số học (SAR giữ nguyên bit dấu!)" },
      { "asm": "RCL A, n", "cpp": "Quay trái qua cờ CF", "meaning": "Cờ CF nối vào thành vòng tròn 9-bit hoặc 17-bit để quay" }
    ]
  }
];
