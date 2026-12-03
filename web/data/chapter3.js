window.VXL_CHAPTERS = window.VXL_CHAPTERS || [];
window.VXL_CHAPTERS.push({
  "id": "chapter-3",
  "number": 3,
  "title": "Chương 3: Kỹ thuật Vi xử lý – Phần 3",
  "subtitle": "Kiến trúc VXL, Mã hóa lệnh nhị phân, Tốc độ lệnh, Cờ & Ngắt INT/IRET",
  "sourceFile": "Bài tập KT vi xử lý - phần 3.docx",
  "questions": [
    {
      "id": "c3-q1",
      "label": "Câu 1",
      "isEnglish": false,
      "question": "Đa số các smartphone sử dụng bộ vi xử lý có đặc điểm:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Tập lệnh phức tạp",
        "Cấu trúc phức tạp",
        "Tiêu thụ năng lượng thấp",
        "Cả 3 đáp án trên"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Smartphone dùng kiến trúc ARM (RISC) với tập lệnh đơn giản và tối ưu tiêu thụ năng lượng thấp để tiết kiệm pin và không quá nhiệt.",
      "explanation": [
        "Điện thoại thông minh dùng pin dung lượng hạn chế và không có quạt tản nhiệt chủ động như PC.",
        "Do đó đa số smartphone sử dụng chip ARM dựa trên triết lý RISC: tập lệnh đơn giản (không phải tập lệnh phức tạp CISC), cấu trúc đường ống gọn nhẹ và đặc biệt ưu tiên TIÊU THỤ NĂNG LƯỢNG THẤP."
      ],
      "cppCode": "// Kiến trúc RISC (ARM) trên smartphone tối ưu năng lượng:\n// Lệnh độ dài cố định, ít chu kỳ giải mã -> ít tiêu hao điện năng cho mỗi phép tính.",
      "cppNote": "RISC = Reduced Instruction Set Computer (tập lệnh rút gọn, ngược với 'Tập lệnh phức tạp' của CISC).",
      "examTip": "Smartphone -> ARM -> Tiêu thụ năng lượng thấp (đừng chọn 'Tập lệnh phức tạp' hay 'Cả 3')."
    },
    {
      "id": "c3-q2",
      "label": "Câu 2",
      "isEnglish": false,
      "question": "Card đồ họa RTX 2080TI thuộc loại vi xử lý nào:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Vi xử lý đa năng",
        "Bộ xử lý tín hiệu số (DSP)",
        "Vi điều khiển",
        "Vi xử lý chuyên dụng (ASIP)"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "GPU như RTX 2080Ti được thiết kế chuyên biệt cho xử lý đồ họa và tính toán ma trận song song -> thuộc loại Vi xử lý chuyên dụng (ASIP).",
      "explanation": [
        "Vi xử lý đa năng (GPP - General Purpose Processor): như CPU Intel Core i7, AMD Ryzen dùng chạy hệ điều hành và mọi loại phần mềm.",
        "Vi điều khiển (MCU): tích hợp CPU + RAM/ROM + ngoại vi trên 1 chip cho điều khiển nhúng (STM32, Arduino...).",
        "Bộ xử lý tín hiệu số (DSP): tối ưu cho xử lý tín hiệu liên tục như âm thanh, radar.",
        "ASIP (Application-Specific Instruction-set Processor / bộ xử lý chuyên dụng theo ứng dụng): tối ưu kiến trúc và tập lệnh cho một miền bài toán cụ thể — GPU (RTX 2080Ti) là ví dụ điển hình cho xử lý đồ họa song song."
      ],
      "cppCode": "// GPU (ASIP) thực thi hàng nghìn nhân tính toán song song cho đồ họa/shader:\n// Ví dụ minh họa tính màu cho 1 triệu pixel độc lập nhau:\n// for (int i = 0; i < 1000000; i++) pixels[i] = shade(pixels[i]);",
      "cppNote": "ASIP = Application-Specific Instruction-set Processor (Vi xử lý chuyên dụng cho ứng dụng cụ thể).",
      "examTip": "Thấy GPU / Card đồ họa RTX -> chọn Vi xử lý chuyên dụng (ASIP)."
    },
    {
      "id": "c3-q3",
      "label": "Câu 3",
      "isEnglish": false,
      "question": "Lệnh JO là lệnh nhảy:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Ngắn",
        "Gần",
        "Xa",
        "Cả 3 đáp án trên"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Trên 8086/8088, TẤT CẢ các lệnh nhảy có điều kiện (như JO, JZ, JE, JB, JG...) đều chỉ là lệnh nhảy NGẮN (Short Jump, khoảng cách -128..+127 byte).",
      "explanation": [
        "Kiến trúc 8086 chia lệnh nhảy JMP làm 3 loại: Nhảy ngắn (Short: IP + disp 8-bit, trong phạm vi -128..+127 byte), Nhảy gần (Near: trong cùng CS, disp 16-bit), Nhảy xa (Far: đổi cả CS:IP).",
        "Riêng nhóm nhảy CÓ ĐIỀU KIỆN (JO, JNO, JZ, JNZ, JC, JNC, JE, JNE, LOOP...) trên 8086 chỉ có một dạng duy nhất là nhảy NGẮN (mã máy gồm 2 byte: 1 byte opcode + 1 byte độ dời 8-bit có dấu)."
      ],
      "cppCode": "// Nhảy có điều kiện JO (Jump if Overflow):\n// Nếu OF == 1: IP = IP + (int8_t)offset; // chỉ nhảy ngắn trong [-128, +127] byte!",
      "cppNote": "Tương tự lệnh if/goto tầm gần trong 1 hàm nhỏ; muốn nhảy xa có điều kiện ở 8086 phải nhảy ngược lại qua 1 lệnh JMP gần/xa.",
      "examTip": "Cứ gặp bất kỳ lệnh nhảy có điều kiện Jxx nào (JO, JZ, JC, JNLE...) trên 8086 và hỏi tầm nhảy -> chọn 'Ngắn'."
    },
    {
      "id": "c3-q4",
      "label": "Câu 4",
      "isEnglish": false,
      "question": "Trong 4 lệnh sau đây, lệnh nào tốn nhiều byte để mã hóa nhất:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "MOV AL, [BX+1000h]",
        "MOV AL, [SP][DI] + 50h",
        "MOV AL, [SI]",
        "MOV BP, SP"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "MOV AL, [BX+1000h] cần 4 byte (1 byte Opcode + 1 byte ModR/M + 2 byte độ dời 16-bit 1000h). Các lệnh còn lại tốn 2 hoặc 3 byte (riêng B không hợp lệ vì 8086 không cho dùng [SP]).",
      "explanation": [
        "Phân tích số byte mã máy của từng lệnh 8086:",
        "• A. MOV AL, [BX+1000h]: 1 byte Opcode + 1 byte ModR/M (MOD=10) + 2 byte displacement 1000h = 4 byte.",
        "• B. MOV AL, [SP][DI] + 50h: (Chú ý 8086 thực tế không hỗ trợ [SP] làm thanh ghi cơ sở, chỉ hỗ trợ [BX]/[BP], nhưng nếu xét độ dời 50h thì chỉ tốn 1 byte displacement -> tổng 3 byte nếu hợp lệ).",
        "• C. MOV AL, [SI]: 1 byte Opcode + 1 byte ModR/M (MOD=00, không có disp) = 2 byte.",
        "• D. MOV BP, SP: 1 byte Opcode + 1 byte ModR/M (MOD=11, hai thanh ghi) = 2 byte."
      ],
      "cppCode": "// So sánh độ dài mã máy (bytes) trong x86 16-bit:\n// MOV BP, SP          -> 2 bytes (8B EC)\n// MOV AL, [SI]        -> 2 bytes (8A 04)\n// MOV AL, [BX+50h]    -> 3 bytes (8A 47 50)\n// MOV AL, [BX+1000h]  -> 4 bytes (8A 87 00 10) <-- Nhiều byte nhất!",
      "cppNote": "Độ dời 16-bit (như 1000h) luôn cộng thêm hẳn 2 byte vào kích thước lệnh, trong khi độ dời 8-bit (50h) chỉ tốn 1 byte.",
      "examTip": "Đếm độ dài lệnh MOV 8086: luôn có 2 byte đầu (Opcode + ModR/M), cộng thêm 0/1/2 byte tùy kích thước hằng số độ dời."
    },
    {
      "id": "c3-q5",
      "label": "Câu 5",
      "isEnglish": false,
      "question": "Mã hóa nhị phân của lệnh MOV CX, [BX][DI] + 32DEh là:",
      "codeAsm": "MOV CX, [BX][DI] + 32DEh",
      "questionVi": "",
      "options": [
        "10001011 00001001 11011110 00100010",
        "10001001 10001001 11011110 00110010",
        "10001011 10001001 11011110 00110010",
        "10001011 10001001 10111110 00110010"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Byte 1 = 10001011 (D=1, W=1); Byte 2 = 10001001 (MOD=10, REG=001 cho CX, R/M=001 cho [BX+DI]); Byte 3-4 = DEh (11011110) rồi 32h (00110010) theo Little-Endian.",
      "explanation": [
        "Byte 1 (Opcode MOV reg/mem): 6 bit mã lệnh = 100010. Bit D = 1 (đích là thanh ghi CX nằm ở trường REG). Bit W = 1 (toán hạng 16-bit CX). Ghép lại: 100010 1 1 = 10001011 (8Bh).",
        "Byte 2 (ModR/M): MOD = 10 (vì độ dời 32DEh là 16-bit). REG = 001 (mã thanh ghi CX). R/M = 001 (chế độ địa chỉ [BX + DI]). Ghép lại: 10 001 001 = 10001001 (89h).",
        "Byte 3 & Byte 4 (Độ dời 32DEh theo chuẩn Little-Endian): byte thấp DEh đứng trước, byte cao 32h đứng sau.",
        "Đổi ra nhị phân: DEh = 1101 1110, 32h = 0011 0010.",
        "Chuỗi 4 byte đầy đủ: 10001011 10001001 11011110 00110010 (đáp án C)."
      ],
      "cppCode": "#include <bitset>\n#include <iostream>\n\nint main() {\n    uint8_t b1 = (0b100010 << 2) | (1 << 1) | 1; // D=1, W=1 -> 10001011\n    uint8_t b2 = (0b10 << 6) | (0b001 << 3) | 0b001; // MOD=10, CX=001, [BX+DI]=001 -> 10001001\n    uint8_t b3 = 0xDE; // Byte thấp của 32DEh -> 11011110\n    uint8_t b4 = 0x32; // Byte cao  của 32DEh -> 00110010\n    std::cout << std::bitset<8>(b1) << ' ' << std::bitset<8>(b2) << ' '\n              << std::bitset<8>(b3) << ' ' << std::bitset<8>(b4) << '\\n';\n    return 0;\n}",
      "cppNote": "Chỉ cần đổi DEh = 1101 1110 và 32h = 0011 0010 cùng với bit D=1, MOD=10 là loại ngay A, B, D.",
      "examTip": "Kiểm tra nhanh 4 điểm: D=1 (vào thanh ghi -> bit kế cuối = 1), MOD=10 (2 bit đầu byte 2), DEh trước và 32h sau."
    },
    {
      "id": "c3-q6",
      "label": "Câu 6",
      "isEnglish": false,
      "question": "2 câu lệnh nhảy nào được sử dụng như nhau:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "JZ / JNZ",
        "JGE / JL",
        "JA / JNBE",
        "JP / JO"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "JA (Jump if Above: lớn hơn không dấu) và JNBE (Jump if Not Below or Equal: không nhỏ hơn hoặc bằng) có cùng điều kiện nhảy (CF=0 và ZF=0) và cùng opcode.",
      "explanation": [
        "Xét từng cặp:",
        "• JZ (bằng 0) và JNZ (khác 0) trái ngược nhau.",
        "• JGE (>= có dấu) và JL (< có dấu) trái ngược nhau.",
        "• JA (Above: > không dấu) và JNBE (Not Below or Equal: không <= không dấu, tức >) là HAI TÊN GỌI KHÁC NHAU CỦA CÙNG MỘT LỆNH (cùng nhảy khi CF=0 và ZF=0).",
        "• JP (chẵn lẻ bit) và JO (tràn số) kiểm tra hai cờ hoàn toàn khác nhau."
      ],
      "cppCode": "// Trong so sánh không dấu (uint16_t a, b):\n// a > b  tương đương với  !(a <= b)\n// JA     tương đương với  JNBE (Jump if Not Below or Equal)",
      "cppNote": "Trong hợp ngữ x86, rất nhiều lệnh nhảy chỉ là tên gọi khác (alias) của nhau để người lập trình đọc code tự nhiên hơn.",
      "examTip": "Cặp đồng nghĩa hay thi: JE = JZ, JNE = JNZ, JA = JNBE, JB = JNAE = JC, JG = JNLE, JL = JNGE."
    },
    {
      "id": "c3-q7",
      "label": "Câu 7",
      "isEnglish": false,
      "question": "Câu lệnh nào sau đây có tốc độ thực thi nhanh nhất:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "DEC BL",
        "DIV BL",
        "MOV BL,CL",
        "OUT 12H,AL"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "MOV BL, CL chỉ sao chép dữ liệu trực tiếp giữa hai thanh ghi bên trong CPU (chỉ tốn 2 chu kỳ xung nhịp trên 8086), nhanh nhất trong 4 lệnh.",
      "explanation": [
        "So sánh số chu kỳ xung nhịp (clock cycles) trên CPU 8086:",
        "• MOV BL, CL (thanh ghi -> thanh ghi): chỉ tốn 2 chu kỳ đồng hồ, không cần qua ALU hay bus ngoài.",
        "• DEC BL: phải đưa qua ALU trừ đi 1 và cập nhật thanh ghi cờ -> tốn 3 chu kỳ.",
        "• OUT 12h, AL: phải giao tiếp qua bus I/O bên ngoài CPU -> tốn ~10 chu kỳ.",
        "• DIV BL: phép chia phần cứng là lệnh chậm nhất -> tốn tới ~80–90 chu kỳ."
      ],
      "cppCode": "// Thứ tự từ nhanh đến chậm trong CPU:\n// 1. Gán thanh ghi-thanh ghi: b = c;      (MOV BL, CL - nhanh nhất)\n// 2. Tăng/giảm thanh ghi:     b--;        (DEC BL)\n// 3. Xuất cổng I/O ngoài:     out(0x12,a);(OUT 12h, AL)\n// 4. Phép chia số học:        a / b;      (DIV BL - chậm nhất!)",
      "cppNote": "Truyền dữ liệu nội bộ giữa 2 thanh ghi luôn là thao tác nhanh nhất trong mọi bộ vi xử lý.",
      "examTip": "MOV reg, reg luôn nhanh nhất; DIV / IDIV luôn chậm nhất."
    },
    {
      "id": "c3-q8",
      "label": "Câu 8",
      "isEnglish": false,
      "question": "Khi thực hiện lệnh PUSHF thanh ghi SP thay đổi thế nào:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Thanh ghi SP tăng 1",
        "Thanh ghi SP tăng 2",
        "Thanh ghi SP giảm 1",
        "Thanh ghi SP giảm 2"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "PUSHF đẩy thanh ghi cờ 16-bit (2 byte) vào ngăn xếp. Vì ngăn xếp mọc xuống dưới (về phía địa chỉ thấp), SP giảm đi 2.",
      "explanation": [
        "PUSHF (Push Flags) cất toàn bộ thanh ghi cờ (FR - kích thước 16 bit = 2 byte trên 8086) vào đỉnh ngăn xếp.",
        "Trong kiến trúc x86, ngăn xếp phát triển từ địa chỉ CAO xuống địa chỉ THẤP: mỗi lần PUSH 16-bit thì SP = SP - 2 rồi mới ghi dữ liệu.",
        "Ngược lại, khi POPF thì lấy 2 byte ra rồi SP tăng 2."
      ],
      "cppCode": "void pushf(uint8_t* stack_mem, uint16_t& sp, uint16_t flags) {\n    sp -= 2; // Đẩy 16-bit (2 byte) -> SP giảm 2!\n    stack_mem[sp]     = flags & 0xFF;\n    stack_mem[sp + 1] = (flags >> 8) & 0xFF;\n}",
      "cppNote": "Mọi lệnh PUSH trên 8086 (PUSH AX, PUSHF, CALL NEAR, INT...) đều làm SP giảm (chứ không tăng).",
      "examTip": "Nhớ quy tắc Stack x86: PUSH -> SP GIẢM; POP -> SP TĂNG. PUSHF 16-bit giảm 2; PUSHFD 32-bit giảm 4."
    },
    {
      "id": "c3-q9",
      "label": "Câu 9",
      "isEnglish": false,
      "question": "Các bit cờ SF, CF và PF bằng bao nhiêu sau câu lệnh NEG BX, biết rằng BX = 34AEh",
      "codeAsm": "NEG BX ; với BX = 34AEh",
      "questionVi": "",
      "options": [
        "CF = 1, SF = 1, PF = 1",
        "CF = 0, SF = 1, PF = 1",
        "CF = 1, SF = 1, PF = 0",
        "CF = 1, SF = 0, PF = 0"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "NEG BX tính 0 - 34AEh = CB52h. Vì BX != 0 nên CF = 1; MSB của CB52h là 1 nên SF = 1; byte thấp 52h = 01010010b có 3 bit 1 (lẻ) nên PF = 0.",
      "explanation": [
        "Lệnh NEG BX lấy số đối bù 2: BX = 0000h - 34AEh.",
        "Tính nhanh bù 2 của 34AEh: FFFFh - 34AEh + 1 = CB51h + 1 = CB52h.",
        "1) Cờ CF: Riêng với lệnh NEG, CF = 0 nếu toán hạng ban đầu bằng 0, và CF = 1 nếu toán hạng khác 0. Vì 34AEh != 0 -> CF = 1.",
        "2) Cờ SF: Chữ số đầu tiên là C (= 1100b), tức bit cao nhất (bit 15) = 1 -> SF = 1.",
        "3) Cờ PF (Parity Flag): CHỈ XÉT 8 BIT THẤP (byte thấp BL = 52h)! Đổi 52h = 0101 0010b -> đếm thấy có 3 bit 1 (số LẺ) -> PF = 0."
      ],
      "cppCode": "#include <iostream>\n#include <bitset>\n#include <cstdint>\n\nint main() {\n    uint16_t bx = 0x34AE;\n    bool CF = (bx != 0);              // 1\n    bx = (uint16_t)(- (int16_t)bx);   // NEG BX -> 0xCB52\n    bool SF = (bx & 0x8000) != 0;     // Bit 15 = 1 -> SF = 1\n    uint8_t low_byte = bx & 0xFF;     // 0x52 = 01010010b (3 bit '1')\n    bool PF = (std::bitset<8>(low_byte).count() % 2 == 0); // 3 lẻ -> PF = 0\n\n    std::cout << \"BX=\" << std::hex << bx << \" CF=\" << CF << \" SF=\" << SF << \" PF=\" << PF << '\\n';\n    return 0;\n}",
      "cppNote": "Hai quy tắc dễ quên nhất ở bài này: (1) NEG số khác 0 luôn bật CF = 1; (2) PF luôn chỉ đếm bit 1 trên 8 bit thấp (BL), KHÔNG đếm cả 16 bit!",
      "examTip": "Cẩn thận: nếu đếm cả 16 bit của CB52h có 8 bit 1 (chẵn) sẽ chọn nhầm A! Hãy nhớ PF chỉ tính trên 8 bit thấp (52h)."
    },
    {
      "id": "c3-q10",
      "label": "Câu 10",
      "isEnglish": false,
      "question": "Lệnh JNLE thực hiện nhảy trong đoạn nào:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Đoạn ngăn xếp",
        "Đoạn mã",
        "Đoạn dữ liệu",
        "Cả 3 đáp án trên"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Mọi lệnh nhảy (Jump) đều thay đổi con trỏ lệnh IP (hoặc CS:IP) để chuyển tới một chỉ thị khác nằm trong Đoạn mã (Code Segment).",
      "explanation": [
        "Mã chương trình (các câu lệnh máy) luôn được lưu trữ trong Đoạn mã (Code Segment - CS).",
        "Lệnh JNLE (Jump if Not Less or Equal, tương đương JG) chỉ cộng thêm một độ dời ngắn vào thanh ghi IP để nhảy tới câu lệnh đích bên trong Đoạn mã.",
        "Ngăn xếp (SS) dùng chứa stack, Đoạn dữ liệu (DS) chứa biến — CPU không nhảy lệnh vào đó để thực thi."
      ],
      "cppCode": "// Khi lệnh JNLE nhảy:\n// IP = IP + offset; // CS giữ nguyên -> luôn nằm trong Code Segment (Đoạn mã)",
      "cppNote": "Nhảy = rẽ nhánh thực thi câu lệnh -> luôn nằm trong Đoạn mã (Code Segment).",
      "examTip": "Hỏi lệnh nhảy thực hiện trong đoạn nào -> chọn Đoạn mã."
    },
    {
      "id": "c3-q11",
      "label": "Câu 11",
      "isEnglish": false,
      "question": "Đỉnh ngăn xếp của bộ vi xử lý 32bit của hãng Intel được xác định bởi cặp thanh ghi:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "SS và SP",
        "CS và EIP",
        "ESS và ESP",
        "SS và ESP"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Trên kiến trúc Intel 32-bit (IA-32 như 80386 trở lên), con trỏ ngăn xếp mở rộng thành ESP (32-bit), còn thanh ghi đoạn vẫn giữ tên SS (16-bit) -> cặp SS và ESP.",
      "explanation": [
        "Khi nâng từ 16-bit (8086) lên 32-bit (80386+), các thanh ghi con trỏ Offset được thêm chữ 'E' (Extended): IP -> EIP, SP -> ESP, BP -> EBP.",
        "Tuy nhiên các thanh ghi đoạn (Segment Registers) KHÔNG thêm chữ E và vẫn giữ nguyên kích thước 16-bit: CS, DS, SS, ES (không hề có ESS!).",
        "Do đó trên VXL 32-bit, lệnh kế tiếp dùng CS:EIP, còn đỉnh ngăn xếp là SS:ESP."
      ],
      "cppCode": "// So sánh 16-bit vs 32-bit Intel:\n// 16-bit (8086):   Code = CS:IP,   Stack = SS:SP\n// 32-bit (IA-32):  Code = CS:EIP,  Stack = SS:ESP  (KHÔNG có ESS!)",
      "cppNote": "Chỉ có ESP (Extended SP), không có ESS.",
      "examTip": "Loại ngay đáp án bẫy 'ESS và ESP', chọn 'SS và ESP'."
    },
    {
      "id": "c3-q12",
      "label": "Câu 12",
      "isEnglish": false,
      "question": "Lệnh nào thiết lập (bật) bit MSB của thanh ghi AX",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "XOR AX, 8000h",
        "OR AX, 8000h",
        "AND AX, 8000h",
        "SUB AX, 8000h"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Bit MSB của AX (16-bit) là bit 15, tương ứng mặt nạ 8000h. Phép OR với 1 luôn ép bit đó thành 1 và giữ nguyên 15 bit còn lại -> OR AX, 8000h.",
      "explanation": [
        "MSB (Most Significant Bit) của AX (16-bit) là bit cao nhất — bit 15.",
        "Giá trị mặt nạ chỉ có bit 15 bằng 1 là 1000 0000 0000 0000b = 8000h.",
        "• OR AX, 8000h: bit 15 OR 1 = 1 (luôn bật thành 1); các bit khác OR 0 = giữ nguyên -> ĐÚNG.",
        "• XOR AX, 8000h: chỉ ĐẢO bit 15 (nếu bit 15 đang là 1 thì bị tắt thành 0!).",
        "• AND AX, 8000h: XÓA sạch 15 bit còn lại về 0."
      ],
      "cppCode": "#include <cstdint>\n\nint main() {\n    uint16_t ax = 0x1234;\n    // Bật bit MSB (bit 15) trong C++:\n    ax |= 0x8000; // OR AX, 8000h -> ax = 0x9234 (giữ nguyên các bit khác)\n    return 0;\n}",
      "cppNote": "Trong C++, bật bit luôn dùng |= (OR), xóa bit dùng &= (AND), đảo bit dùng ^= (XOR).",
      "examTip": "Thấy từ khóa 'thiết lập / bật bit' (set bit) -> chọn ngay phép OR!"
    },
    {
      "id": "c3-q13",
      "label": "Câu 13",
      "isEnglish": false,
      "question": "Khi thực hiện lệnh INT :",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Lần lượt cất các thanh ghi FR, CS, IP vào ngăn xếp",
        "Lần lượt cất các thanh ghi FR, IP, CS vào ngăn xếp",
        "Lần lượt cất các thanh ghi CS, IP, FR vào ngăn xếp",
        "Lần lượt cất các thanh ghi IP, CS, FR vào ngăn xếp"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Khi xảy ra ngắt (INT), CPU 8086 lần lượt đẩy vào stack theo thứ tự: FR (thanh ghi cờ) -> CS -> IP.",
      "explanation": [
        "Để xử lý ngắt xong có thể quay về chạy tiếp đúng trạng thái ban đầu, CPU 8086 thực hiện tự động các bước:",
        "1. Đẩy thanh ghi cờ FR (Flags Register) vào ngăn xếp.",
        "2. Đặt lại IF = 0 và TF = 0 để tạm khóa ngắt lồng và chế độ từng bước.",
        "3. Đẩy thanh ghi CS vào ngăn xếp.",
        "4. Đẩy thanh ghi IP vào ngăn xếp (IP nằm ở đỉnh stack trên cùng).",
        "5. Nạp CS:IP mới từ bảng vector ngắt (IVT) để chạy trình phục vụ ngắt (ISR)."
      ],
      "cppCode": "// Thứ tự PUSH khi CPU gọi ngắt INT n:\nvoid cpu_int(uint16_t FR, uint16_t CS, uint16_t IP) {\n    push(FR); // Cất cờ đầu tiên\n    push(CS); // Cất Code Segment thứ hai\n    push(IP); // Cất Instruction Pointer cuối cùng (nằm trên đỉnh stack)\n}",
      "cppNote": "Stack vào sau ra trước (LIFO): PUSH theo thứ tự FR -> CS -> IP, nên khi IRET POP ra sẽ theo thứ tự ngược lại IP -> CS -> FR!",
      "examTip": "Nhớ quy tắc LIFO: INT cất (FR, CS, IP), còn IRET lấy (IP, CS, FR)."
    },
    {
      "id": "c3-q14",
      "label": "Câu 14",
      "isEnglish": false,
      "question": "Khi thực hiện lệnh INT",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "IF = 0, TF = 0",
        "IF = 0, TF = 1",
        "IF = 1, TF = 0",
        "IF = 1, TF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Ngay sau khi cất FR vào ngăn xếp, lệnh INT tự động xóa cả hai cờ IF = 0 (cấm ngắt ngoài lồng vào) và TF = 0 (tắt chế độ chạy từng lệnh).",
      "explanation": [
        "Khi CPU nhảy vào trình phục vụ ngắt (ISR), nó tự động xóa hai cờ điều khiển quan trọng:",
        "• IF = 0: Không để các ngắt che được bên ngoài chen ngang khi chưa lưu/xử lý xong ngữ cảnh ban đầu (ISR có thể tự bật lại STI nếu muốn).",
        "• TF = 0: Nếu người dùng đang debug từng bước (Single-step) mà gọi INT, thì việc xóa TF = 0 giúp không bị kẹt debug từng lệnh bên trong trình ngắt.",
        "Khi gặp IRET ở cuối trình ngắt, giá trị FR cũ được POP ra nên IF và TF tự động khôi phục."
      ],
      "cppCode": "// Sau khi push(FR), phần cứng CPU làm thêm:\nbool IF = false; // Tắt ngắt ngoài tạm thời\nbool TF = false; // Tắt chế độ trap (single-step debug)",
      "cppNote": "Vì FR cũ đã được lưu an toàn trên stack trước đó, CPU yên tâm xóa IF=0 và TF=0 trong lúc chạy ngắt.",
      "examTip": "INT luôn tắt cả hai cờ ngắt & bẫy: IF = 0, TF = 0."
    },
    {
      "id": "c3-q15",
      "label": "Câu 15",
      "isEnglish": false,
      "question": "Khi gặp lệnh IRET:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Lần lượt lấy CS, IP, FR từ ngăn xếp",
        "Lần lượt lấy CS, FR, IP từ ngăn xếp",
        "Lần lượt lấy IP, CS, FR từ ngăn xếp",
        "Lần lượt lấy IP, FR, CS từ ngăn xếp"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Theo nguyên lý LIFO của stack, lệnh IRET lấy ra theo thứ tự ngược lại với lúc INT đẩy vào: IP trước -> CS -> FR sau cùng.",
      "explanation": [
        "Lúc vào ngắt (INT), CPU đã PUSH lần lượt: FR, rồi CS, rồi IP (IP nằm trên đỉnh stack).",
        "Khi kết thúc trình ngắt bằng lệnh IRET (Interrupt Return), CPU POP ngược lại từ đỉnh stack:",
        "1. POP IP trước.",
        "2. POP CS thứ hai.",
        "3. POP FR (thanh ghi cờ) cuối cùng — khôi phục toàn bộ cờ (kể cả IF, TF) và quay về đúng lệnh đang dang dở."
      ],
      "cppCode": "// Thứ tự POP khi gặp IRET (LIFO ngược lại với INT):\nvoid cpu_iret() {\n    IP = pop(); // Đỉnh stack là IP\n    CS = pop(); // Tiếp theo là CS\n    FR = pop(); // Dưới cùng là FR\n}",
      "cppNote": "Giống như xếp chồng 3 cái đĩa: đặt đĩa FR xuống trước, đĩa CS lên giữa, đĩa IP lên trên cùng. Lúc nhấc ra phải nhấc IP -> CS -> FR.",
      "examTip": "Liên kết Câu 13 và Câu 15 để không bao giờ quên: INT = (FR, CS, IP); IRET = (IP, CS, FR)."
    }
  ]
});
