window.VXL_CHAPTERS = window.VXL_CHAPTERS || [];
window.VXL_CHAPTERS.push({
  "id": "chapter-2",
  "number": 2,
  "title": "Chương 2: Kỹ thuật Vi xử lý – Phần 2",
  "subtitle": "Ngăn xếp, Cờ trạng thái, Phép toán bit, Số bù 2 & Chuẩn IEEE 754",
  "sourceFile": "Bài tập kĩ thuật vi xử lý - phần 2 -.docx",
  "questions": [
    {
      "id": "c2-q1",
      "label": "Câu 1",
      "isEnglish": false,
      "question": "AL sẽ bằng bao nhiêu khi thực hiện đoạn lệnh sau?",
      "codeAsm": "MOV CX, 2F3Dh\nMOV BP, SP\nPUSH [11Ah]\nPUSH CX\nMOV AL, [BP - 3]",
      "questionVi": "",
      "options": [
        "01h",
        "1Ah",
        "2Fh",
        "3Dh"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Ngăn xếp mọc ngược xuống dưới: PUSH [11Ah] chiếm [BP-1] và [BP-2]; PUSH CX đặt CH (2Fh) vào [BP-3] và CL (3Dh) vào [BP-4]. Vậy AL = 2Fh.",
      "explanation": [
        "Giả sử ban đầu BP = SP = S. Mỗi lệnh PUSH trên 8086 đẩy 2 byte (16-bit) vào stack và làm SP giảm đi 2.",
        "PUSH [11Ah]: SP giảm xuống S - 2. Ô nhớ 16-bit tại [S-2] và [S-1] chứa dữ liệu của [11Ah].",
        "PUSH CX (CX = 2F3Dh): SP giảm tiếp xuống S - 4. Theo Little-Endian, byte thấp CL = 3Dh nằm ở địa chỉ thấp [S - 4], byte cao CH = 2Fh nằm ở địa chỉ cao hơn [S - 3].",
        "Lệnh MOV AL, [BP - 3] đọc 1 byte tại địa chỉ S - 3 -> chính là byte cao CH = 2Fh!"
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t stack[100] = {0};\n    int sp = 50;\n    int bp = sp;             // MOV BP, SP\n\n    uint16_t cx = 0x2F3D;    // CH = 0x2F, CL = 0x3D\n    // PUSH [11Ah] (2 byte):\n    sp -= 2;\n    // PUSH CX (2 byte, Little-Endian):\n    sp -= 2;\n    stack[sp]     = cx & 0xFF;        // [BP - 4] = 0x3D (CL)\n    stack[sp + 1] = (cx >> 8) & 0xFF; // [BP - 3] = 0x2F (CH)\n\n    uint8_t al = stack[bp - 3];       // MOV AL, [BP - 3]\n    std::cout << std::hex << (int)al << '\\n'; // In ra: 2f\n    return 0;\n}",
      "cppNote": "Khi PUSH một thanh ghi 16-bit lên stack, byte thấp đi vào [SP] mới (nhỏ hơn), byte cao đi vào [SP+1] (lớn hơn).",
      "examTip": "Vẽ sơ đồ 4 ô nhớ từ [BP-1] xuống [BP-4] ra giấy nháp trong 10 giây, bạn sẽ không bao giờ nhầm giữa 2Fh và 3Dh."
    },
    {
      "id": "c2-q2",
      "label": "Câu 2",
      "isEnglish": false,
      "question": "Dung lượng nhớ lớn nhất mà hệ vi xử lý có 16 bit địa chỉ quản lý được là bao nhiêu?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "16 MB",
        "64 KB",
        "1 MB",
        "24 KB"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Với n = 16 đường dây địa chỉ, CPU đánh địa chỉ được tối đa 2^16 = 65.536 ô nhớ byte = 64 KB.",
      "explanation": [
        "Mỗi đường địa chỉ truyền 1 bit (0 hoặc 1). Có 16 bit địa chỉ thì tạo được 2^16 tổ hợp địa chỉ khác nhau.",
        "Tính toán: 2^16 = 2^6 × 2^10 = 64 × 1024 byte = 64 KB (vì 1 KB = 1024 byte).",
        "Lưu ý phân biệt: CPU 8086 có bus địa chỉ 20 bit nên mới quản lý được 2^20 = 1 MB; còn đề bài hỏi rõ hệ VXL có 16 bit địa chỉ nên đáp án chuẩn là 64 KB."
      ],
      "cppCode": "#include <iostream>\n\nint main() {\n    int address_bits = 16;\n    unsigned long max_bytes = 1UL << address_bits; // 2^16 = 65536 bytes\n    unsigned long max_kb = max_bytes / 1024;       // 64 KB\n    std::cout << max_kb << \" KB\\n\";\n    return 0;\n}",
      "cppNote": "Công thức tổng quát cho mọi bài bus địa chỉ: Dung lượng = 2^(số bit địa chỉ) byte.",
      "examTip": "Đừng đánh nhầm 1 MB theo quán tính học 8086: 16 bit = 64 KB, 20 bit = 1 MB, 24 bit = 16 MB, 32 bit = 4 GB."
    },
    {
      "id": "c2-q3",
      "label": "Câu 3",
      "isEnglish": false,
      "question": "Lệnh nào có thể dùng để kiểm tra byte tại DS:2000 bằng hoặc khác 0 nếu DI=2000h?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "TEST [DI], [DI]",
        "CMP [2000], 0",
        "CMP [DI], 0",
        "Cả 3 lệnh"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "CMP [DI], 0 hợp lệ vì một toán hạng là bộ nhớ ([DI]) và một toán hạng là hằng số 0. Lệnh A sai vì hai toán hạng đều trỏ bộ nhớ; lệnh B sai vì 2000 không có 'h'.",
      "explanation": [
        "Quy tắc cú pháp x86 8086: Một lệnh KHÔNG BAO GIỜ được có cả 2 toán hạng đều là ô nhớ -> TEST [DI], [DI] (A) bị lỗi biên dịch.",
        "Phương án B viết CMP [2000], 0: thứ nhất, số 2000 không có hậu tố 'h' là thập phân (khác 2000h); thứ hai, trong hợp ngữ MASM/TASM, [2000] không có tên đoạn thường bị hiểu là hằng số chứ không truy cập DS:2000h.",
        "Phương án C: DI = 2000h, nên CMP [DI], 0 (trong ngữ cảnh byte) so sánh ô nhớ tại DS:2000h với 0 để bật/tắt cờ ZF."
      ],
      "cppCode": "uint8_t ds_mem[65536] = {0};\nuint16_t di = 0x2000;\n\n// CMP [DI], 0:\nuint8_t tmp = ds_mem[di] - 0;\nbool is_zero = (tmp == 0); // Kiểm tra bằng hoặc khác 0 qua cờ ZF",
      "cppNote": "Trong Assembly x86 không có phép Memory-to-Memory trực tiếp; ít nhất một bên phải là thanh ghi hoặc hằng số.",
      "examTip": "Thấy 2 ngoặc vuông cùng nằm trong một lệnh (như MOV [SI], [DI] hoặc TEST [DI], [DI]) -> loại ngay vì sai cú pháp 8086."
    },
    {
      "id": "c2-q4",
      "label": "Câu 4",
      "isEnglish": false,
      "question": "Chọn biểu diễn nhị phân của -63",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "11000001",
        "10001000",
        "00111001",
        "01001010"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Biểu diễn số âm theo chuẩn bù 2 (8-bit): +63 = 00111111, đảo toàn bộ bit thành 11000000, cộng thêm 1 ra 11000001.",
      "explanation": [
        "Bước 1: Viết +63 dưới dạng nhị phân 8-bit: 63 = 32 + 16 + 8 + 4 + 2 + 1 = 0011 1111.",
        "Bước 2 (Bù 1 - đảo bit 0 thành 1, 1 thành 0): 1100 0000.",
        "Bước 3 (Bù 2 - cộng thêm 1): 1100 0000 + 1 = 1100 0001.",
        "Kiểm tra nhanh: bit cao nhất bằng 1 (số âm), lấy -128 + 64 + 1 = -63. Chính xác!"
      ],
      "cppCode": "#include <bitset>\n#include <iostream>\n\nint main() {\n    int8_t x = -63;\n    // C++ dùng chuẩn bù 2 cho kiểu số nguyên có dấu (int8_t):\n    std::cout << std::bitset<8>((uint8_t)x) << '\\n'; // In ra: 11000001\n    return 0;\n}",
      "cppNote": "Mẹo đổi nhanh số âm -N trong 8-bit bù 2: tính 256 - N rồi đổi sang nhị phân (256 - 63 = 193 = 128 + 64 + 1 = 11000001).",
      "examTip": "Số âm thì bit đầu tiên (MSB) BẮT BUỘC phải là 1 -> loại ngay C và D ngay từ cái nhìn đầu tiên."
    },
    {
      "id": "c2-q5",
      "label": "Câu 5",
      "isEnglish": false,
      "question": "Bit cờ nào sai, sau đoạn chương trình sau:",
      "codeAsm": "MOV AX, 24D4h\nMOV BX, DF5Dh\nSUB AL,BL",
      "questionVi": "",
      "options": [
        "OF = 0",
        "CF = 0",
        "AF = 1",
        "SF = 0"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Phép trừ có dấu: AL = D4h (-44) trừ BL = 5Dh (+93) cho kết quả -137, bị tràn khỏi dải [-128..+127] của 8-bit nên OF phải bằng 1. Do đó phát biểu OF = 0 là SAI.",
      "explanation": [
        "Ta có AL = D4h = 1101 0100b (không dấu = 212, có dấu = -44) và BL = 5Dh = 0101 1101b (không dấu = 93, có dấu = +93).",
        "Thực hiện SUB AL, BL (D4h - 5Dh): không dấu 212 - 93 = 119 = 77h = 0111 0111b.",
        "Kiểm tra CF: 212 >= 93 nên không mượn -> CF = 0 (B đúng).",
        "Kiểm tra SF: bit 7 của 77h (0111 0111b) bằng 0 -> SF = 0 (D đúng).",
        "Kiểm tra AF (nhớ phụ ở nửa byte thấp, bit 3): nửa thấp 4h - Dh phải mượn 1 từ bit 4 -> AF = 1 (C đúng).",
        "Kiểm tra OF (tràn có dấu): (-44) - (+93) = -137, vượt quá giới hạn dưới -128 của int8_t -> kết quả 77h (+119) bị sai dấu! Vậy OF = 1, suy ra câu A (OF = 0) là phát biểu SAI."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t al = 0xD4, bl = 0x5D;\n    uint8_t res = al - bl; // 0x77\n\n    bool CF = (al < bl);                       // false (0)\n    bool SF = (res & 0x80) != 0;               // false (0)\n    bool AF = ((al & 0x0F) < (bl & 0x0F));     // 4 < 13 -> true (1)\n    // Tràn có dấu khi trừ: AL âm (-), BL dương (+), kết quả ra dương (+)!\n    bool OF = (((al ^ bl) & (al ^ res)) & 0x80) != 0; // true (1)!\n\n    std::cout << \"OF=\" << OF << \" CF=\" << CF << \" AF=\" << AF << \" SF=\" << SF << '\\n';\n    return 0;\n}",
      "cppNote": "Dấu hiệu nhận biết OF=1 khi trừ (A - B): hai số trái dấu nhau trừ đi mà kết quả lại cùng dấu với B (âm - dương ra dương!).",
      "examTip": "Đọc kỹ đề hỏi 'Bit cờ nào SAI' chứ không phải 'Bit cờ nào đúng'!"
    },
    {
      "id": "c2-q6",
      "label": "Câu 6",
      "isEnglish": false,
      "question": "Cho biết số lần thay đổi giá trị của thanh ghi CL trong đoạn lệnh sau (biết CX=0100h):",
      "codeAsm": "MOV CL, 4\nLAP: LOOP LAP",
      "questionVi": "",
      "options": [
        "260",
        "261",
        "262",
        "Vô cùng"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "MOV CL, 4 làm CL đổi lần 1 (từ 00h thành 04h, CX = 0104h = 260). Sau đó LOOP chạy 260 lần giảm CX từ 260 về 0, mỗi lần đều làm CL đổi -> 1 + 260 = 261 lần.",
      "explanation": [
        "Ban đầu CX = 0100h (CH = 01h, CL = 00h).",
        "Bước 1: Lệnh MOV CL, 4 nằm NGOÀI vòng lặp, thực hiện 1 lần làm CL đổi từ 00h -> 04h (1 lần thay đổi). Lúc này CX = 0104h = 1×256 + 4 = 260.",
        "Bước 2: Vòng lặp LOOP LAP giảm CX đi 1 mỗi lần lặp cho tới khi CX = 0, tức lặp đúng 260 lần.",
        "Vì mỗi lần CX giảm đi 1 (260 -> 259 -> ... -> 1 -> 0) thì byte thấp CL cũng thay đổi theo (kể cả khi nhảy từ 0100h xuống 00FFh thì CL đổi từ 00h thành FFh).",
        "Tổng số lần CL thay đổi = 1 + 260 = 261 lần."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t cx = 0x0100;\n    uint8_t prev_cl = cx & 0xFF;\n    int changes = 0;\n\n    cx = (cx & 0xFF00) | 4; // MOV CL, 4\n    if ((cx & 0xFF) != prev_cl) { changes++; prev_cl = cx & 0xFF; }\n\n    do {\n        cx--;               // LOOP LAP\n        if ((cx & 0xFF) != prev_cl) { changes++; prev_cl = cx & 0xFF; }\n    } while (cx != 0);\n\n    std::cout << \"So lan CL thay doi: \" << changes << '\\n'; // 261\n    return 0;\n}",
      "cppNote": "So sánh với Câu 16 Chương 1: Câu kia nhãn LAP nằm TRÊN lệnh MOV CL, 2 nên lặp vô hạn; câu này nhãn LAP nằm SAU MOV CL, 4 nên chỉ lặp 260 lần!",
      "examTip": "Công thức nhanh: Nếu CX ban đầu = 0100h và bên ngoài đặt CL = k (k > 0) thì số lần CL đổi = 1 + (256 + k)."
    },
    {
      "id": "c2-q7",
      "label": "Câu 7",
      "isEnglish": false,
      "question": "AX bằng bao nhiêu sau đoạn lệnh dưới đây:",
      "codeAsm": "MOV AX, 0020h\nMOV BX, 0010h\nMOV DX, 0001h\nDIV BX",
      "questionVi": "",
      "options": [
        "0002h",
        "0001h",
        "1002h",
        "0000h"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Lệnh DIV BX (chia 16-bit) lấy cặp 32-bit DX:AX = 00010020h chia cho BX = 0010h, được thương AX = 1002h và dư DX = 0000h.",
      "explanation": [
        "Khi số chia là thanh ghi 16-bit (BX), lệnh DIV tự động ghép DX làm 16 bit cao và AX làm 16 bit thấp thành số bị chia 32-bit DX:AX.",
        "Với DX = 0001h và AX = 0020h -> số bị chia là 00010020h.",
        "Số chia là BX = 0010h (= 16 trong hệ thập phân).",
        "Chia hexa cho 10h rất dễ: chỉ việc bỏ đi 1 chữ số 0 ở cuối (dịch phải 4 bit): 00010020h / 10h = 1002h, số dư = 0.",
        "Thương lưu vào AX = 1002h, phần dư lưu vào DX = 0000h."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t ax = 0x0020, bx = 0x0010, dx = 0x0001;\n    uint32_t dividend = ((uint32_t)dx << 16) | ax; // DX:AX = 0x00010020\n    ax = (uint16_t)(dividend / bx); // Thương -> AX = 0x1002\n    dx = (uint16_t)(dividend % bx); // Dư     -> DX = 0x0000\n    std::cout << std::hex << ax << '\\n';\n    return 0;\n}",
      "cppNote": "Quên DX = 0001h là cái bẫy kinh điển! Nếu chỉ lấy AX / BX = 20h / 10h = 2 thì sẽ chọn nhầm A.",
      "examTip": "Thấy DIV với thanh ghi 16-bit (BX, CX...) -> luôn kiểm tra ngay thanh ghi DX bằng bao nhiêu!"
    },
    {
      "id": "c2-q8",
      "label": "Câu 8",
      "isEnglish": false,
      "question": "Khi thực hiện CALL NEAR, CPU 8086 sẽ cất những thanh ghi nào vào stack?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "IP và CS",
        "CS và IP",
        "CS",
        "IP"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "CALL NEAR gọi hàm nằm trong cùng đoạn mã (CS giữ nguyên), nên CPU chỉ cần cất thanh ghi IP vào stack.",
      "explanation": [
        "CALL NEAR là gọi thủ tục/hàm nằm trong cùng một Code Segment (CS không thay đổi).",
        "Vì CS không đổi, khi hàm con chạy xong lệnh RET chỉ cần quay về đúng địa chỉ offset tiếp theo trong đoạn mã hiện tại -> CPU chỉ cần PUSH IP vào stack.",
        "Ngược lại, nếu là CALL FAR (gọi hàm ở đoạn mã khác), CPU mới phải cất cả CS và IP vào stack."
      ],
      "cppCode": "// Khi gọi hàm cùng segment (CALL NEAR func):\nvoid call_near(uint16_t return_ip) {\n    push(return_ip); // Chỉ lưu IP!\n    // Nhảy IP tới địa chỉ hàm con\n}\n// Khi gặp RET (Near Return): IP = pop();",
      "cppNote": "NEAR = cùng đoạn (chỉ đổi IP -> cất IP). FAR = khác đoạn (đổi cả CS và IP -> cất CS rồi IP).",
      "examTip": "Phân biệt: CALL NEAR cất IP; CALL FAR cất CS, IP; INT (ngắt) cất FR, CS, IP."
    },
    {
      "id": "c2-q9",
      "label": "Câu 9",
      "isEnglish": false,
      "question": "Giá trị AX bằng bao nhiêu sau các lệnh sau:",
      "codeAsm": "MOV AX, 0F0F1H\nSTC\nRCL AX, 2\nADC AH, 1",
      "questionVi": "",
      "options": [
        "C5B7h",
        "C5C7h",
        "C5C8h",
        "B5C7h"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "STC bật CF=1; RCL AX, 2 quay vòng 17-bit (CF, AX) sang trái 2 lần đưa AX thành C3C7h và CF=1; cuối cùng ADC AH, 1 tính C3h + 1 + 1 = C5h -> AX = C5C7h.",
      "explanation": [
        "Bước 1: AX = F0F1h = 1111 0000 1111 0001b. Lệnh STC (Set Carry) đặt CF = 1.",
        "Bước 2: Lệnh RCL AX, 2 (Rotate Carry Left) nối CF vào bên trái AX thành vòng 17-bit [CF | bit15..bit0] = [1 | 1111 0000 1111 0001] rồi quay trái 2 bước:",
        "- Quay lần 1: bit15 (1) vào CF, CF cũ (1) đi vào bit0 -> CF=1, AX = 1110 0001 1110 0011b (E1E3h).",
        "- Quay lần 2: bit15 (1) vào CF, CF cũ (1) đi vào bit0 -> CF=1, AX = 1100 0011 1100 0111b = C3C7h (tức AH = C3h, AL = C7h).",
        "Bước 3: ADC AH, 1 tính AH = C3h + 1 + CF = C3h + 1 + 1 = C5h.",
        "Ghép AH và AL lại: AX = C5C7h."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t ax = 0xF0F1;\n    uint8_t cf = 1; // STC\n\n    for (int i = 0; i < 2; i++) { // RCL AX, 2\n        uint8_t msb = (ax >> 15) & 1;\n        ax = (uint16_t)((ax << 1) | cf);\n        cf = msb;\n    }\n    // Lúc này ax = 0xC3C7, cf = 1\n    uint8_t ah = (ax >> 8) & 0xFF;\n    uint8_t al = ax & 0xFF;\n    ah = (uint8_t)(ah + 1 + cf); // ADC AH, 1 -> 0xC3 + 1 + 1 = 0xC5\n    ax = ((uint16_t)ah << 8) | al;\n\n    std::cout << std::hex << ax << '\\n'; // c5c7\n    return 0;\n}",
      "cppNote": "Khác với dịch bit (<<) chèn 0 vào cuối, lệnh quay RCL lấy chính giá trị cũ của cờ CF chèn vào bit cuối!",
      "examTip": "RCL là Rotate through Carry Left: nhớ vẽ vòng 17-bit gồm 1 bit CF và 16 bit AX để tránh mất bit."
    },
    {
      "id": "c2-q10",
      "label": "Câu 10",
      "isEnglish": false,
      "question": "Xu hướng phát triển của vi xử lý dùng trong Smart phone là:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Giảm kích thước bộ nhớ đệm",
        "Multicore (đa lõi)",
        "Tăng công suất tiêu thụ",
        "Giảm tần số hoạt động"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Do giới hạn tản nhiệt và pin, vi xử lý smartphone phát triển theo hướng đa lõi (Multicore) để tăng hiệu năng mà vẫn tiết kiệm năng lượng.",
      "explanation": [
        "Tăng xung nhịp quá cao làm tăng mạnh nhiệt lượng và hao pin (công suất tỉ lệ với tần số và bình phương điện áp).",
        "Do đó xu hướng hiện đại trên smartphone là dùng kiến trúc đa lõi (Multicore: các lõi hiệu năng cao kết hợp lõi tiết kiệm điện như big.LITTLE), đồng thời tăng bộ nhớ đệm (Cache) và tối ưu tiêu thụ năng lượng thấp.",
        "Các phương án A (giảm cache), C (tăng công suất tiêu thụ), D (giảm tần số) đều đi ngược xu hướng phát triển."
      ],
      "cppCode": "// Trong C++ hiện đại trên smartphone đa lõi (ví dụ 8 nhân):\n// Thay vì ép 1 nhân chạy cực nóng, ta chia việc cho nhiều luồng:\n#include <thread>\nvoid run_on_multicore() {\n    std::thread t1([]{ /* Xử lý giao diện trên nhân tiết kiệm điện */ });\n    std::thread t2([]{ /* Xử lý game/AI trên nhân hiệu năng cao */ });\n    t1.join(); t2.join();\n}",
      "cppNote": "Multicore (đa lõi) là nền tảng của lập trình đa luồng (multithreading) trên điện thoại và máy tính ngày nay.",
      "examTip": "Smartphone luôn ưu tiên: Tiêu thụ năng lượng thấp + Multicore (đa lõi)."
    },
    {
      "id": "c2-q11",
      "label": "Câu 11",
      "isEnglish": false,
      "question": "Lệnh nào dùng để xóa bit 2 của AL?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "AND AL, 0FBh",
        "SUB AL, 4",
        "CMP AL, 4",
        "TEST AL, 4"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Bit 2 có mặt nạ 0000 0100b (04h). Để xóa bit 2 về 0 và giữ nguyên 7 bit còn lại, ta AND với mặt nạ đảo 1111 1011b = FBh.",
      "explanation": [
        "Các bit trong 1 byte đánh số từ phải sang trái: bit 0, bit 1, bit 2, ..., bit 7.",
        "Bit 2 nằm ở vị trí giá trị 2^2 = 4 = 0000 0100b.",
        "Quy tắc phép AND với mặt nạ bit: bit nào AND với 1 sẽ giữ nguyên, bit nào AND với 0 sẽ bị xóa về 0.",
        "Mặt nạ cần dùng có bit 2 = 0 và mọi bit khác = 1: 1111 1011b = FBh. Trong hợp ngữ số hexa bắt đầu bằng chữ cái (F) phải thêm số 0 ở trước -> 0FBh.",
        "Lệnh SUB AL, 4 chỉ trừ số học (nếu bit 2 đang là 0 thì bị mượn làm hỏng các bit khác!); CMP và TEST không làm thay đổi AL."
      ],
      "cppCode": "#include <cstdint>\n\nint main() {\n    uint8_t al = 0b11111111; // 0xFF\n    // Xóa bit 2 trong C++: al &= ~(1 << 2);\n    // ~(1 << 2) = ~(0b00000100) = 0b11111011 = 0xFB\n    al &= 0xFB;              // AND AL, 0FBh -> 0b11111011\n    return 0;\n}",
      "cppNote": "Mẹo nhớ 3 phép bit trong cả C++ lẫn Assembly: Xóa bit dùng AND (~mask), Bật bit dùng OR (mask), Đảo bit dùng XOR (mask).",
      "examTip": "Cứ thấy 'xóa bit' (clear bit) -> tìm ngay lệnh AND!"
    },
    {
      "id": "c2-q12",
      "label": "Câu 12",
      "isEnglish": false,
      "question": "Giả sử AL=39h, hãy chọn lệnh nhảy phù hợp thay cho Jx để chương trình nhảy đến nhãn XUAT trong đoạn chương trình sau:",
      "codeAsm": "CMP AL, '9'\nJx XUAT",
      "questionVi": "",
      "options": [
        "JE",
        "JO",
        "JS",
        "JC"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Ký tự '9' trong bảng mã ASCII có mã hexa là 39h (thập phân 57). Vì AL = 39h bằng '9', phép CMP cho ZF=1 -> dùng JE (Jump if Equal).",
      "explanation": [
        "Trong bảng mã ASCII: ký tự '0' có mã 30h (48), '1' là 31h, ..., '9' có mã là 39h (57).",
        "Lệnh CMP AL, '9' thực hiện 39h - 39h = 00h.",
        "Kết quả bằng 0 nên cờ Zero ZF = 1, còn OF = 0, SF = 0, CF = 0.",
        "Do đó chỉ có lệnh JE (Jump if Equal, tương đương JZ - nhảy khi ZF = 1) thực hiện nhảy tới nhãn XUAT."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t al = 0x39;\n    if (al == '9') { // '9' trong C++ cũng có mã ASCII = 57 = 0x39!\n        std::cout << \"Nhay toi XUAT (JE)!\\n\";\n    }\n    return 0;\n}",
      "cppNote": "Trong C++ và Assembly, '0'..'9' là ký tự có mã ASCII 0x30..0x39, hoàn toàn khác với số nguyên 0..9!",
      "examTip": "Nhớ mốc ASCII: '0' = 30h (48), 'A' = 41h (65), 'a' = 61h (97)."
    },
    {
      "id": "c2-q13",
      "label": "Câu 13",
      "isEnglish": false,
      "question": "Cho biết kết quả của thanh ghi AH khi vi xử lý thực hiện xong chương trình sau:",
      "codeAsm": "     XOR AX, AX\nLap: INC AL\n     ADD AH, AL\n     CMP AL, 12h\n     JNE Lap",
      "questionVi": "",
      "options": [
        "2Eh",
        "ABh",
        "55h",
        "Cả ba đáp án đều sai"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Vòng lặp cộng dồn vào AH các số từ AL = 1 đến AL = 12h (= 18). Tổng 1 + 2 + ... + 18 = 18 × 19 / 2 = 171 = ABh.",
      "explanation": [
        "XOR AX, AX xóa sạch AX = 0 (tức AH = 0, AL = 0).",
        "Mỗi vòng lặp: AL tăng 1 rồi cộng AL vào AH, lặp cho đến khi AL == 12h thì dừng.",
        "Chú ý: 12h là số hệ 16, đổi sang hệ 10 bằng 1×16 + 2 = 18.",
        "Vậy AH nhận tổng: 1 + 2 + 3 + ... + 18 = 18 × (18 + 1) / 2 = 171.",
        "Đổi 171 sang hệ hexa: 171 = 10 × 16 + 11 = ABh (vì 10 là A, 11 là B)."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t ah = 0, al = 0; // XOR AX, AX\n    do {\n        al++;               // INC AL\n        ah += al;           // ADD AH, AL\n    } while (al != 0x12);   // CMP AL, 12h / JNE Lap (0x12 = 18)\n\n    std::cout << std::hex << (int)ah << '\\n'; // In ra: ab (171)\n    return 0;\n}",
      "cppNote": "Đây chính là vòng lặp do { al++; ah += al; } while (al != 18); quen thuộc trong C++.",
      "examTip": "Cẩn thận đọc nhầm 12h thành 12! Tổng 1..12 là 78 (4Eh), còn tổng 1..18 (12h) là 171 (ABh)."
    },
    {
      "id": "c2-q14",
      "label": "Câu 14",
      "isEnglish": false,
      "question": "Để phát triển ứng dụng xử lý thông tin camera độ phân giải cao đặt trên các ngã tư, lựa chọn nào là lựa chọn tối ưu",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Sử dụng 8086",
        "Sử dụng vi điều khiển",
        "Sử dụng vi xử lý đa năng dòng Intel mới nhất",
        "Sử dụng bộ xử lý tín hiệu số cho Video"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Xử lý luồng video độ phân giải cao thời gian thực ngoài ngã tư đòi hỏi tính toán tín hiệu ảnh chuyên dụng, tiết kiệm điện và chi phí hợp lý -> dùng DSP cho Video.",
      "explanation": [
        "8086 (A) quá yếu, 16-bit không thể giải mã hay xử lý video HD.",
        "Vi điều khiển thông thường (B) tốc độ và RAM nhỏ, không đủ xử lý hình ảnh độ phân giải cao thời gian thực.",
        "Vi xử lý đa năng Intel mới nhất (C) tốn điện, tỏa nhiệt cao, đắt đỏ và cồng kềnh khi lắp đặt ngoài trời tại nhiều ngã tư.",
        "Bộ xử lý tín hiệu số (DSP) chuyên cho Video được thiết kế phần cứng tối ưu cho phép nhân-cộng (MAC), lọc ảnh, nén/giải mã video liên tục với chi phí và điện năng tối ưu."
      ],
      "cppCode": "// DSP cho Video tối ưu các phép toán ma trận điểm ảnh song song (MAC):\n// y += weight[k] * pixel[k]; thực hiện trong 1 chu kỳ xung nhịp!",
      "cppNote": "DSP (Digital Signal Processor) sinh ra chuyên để xử lý âm thanh, hình ảnh, video theo thời gian thực.",
      "examTip": "Gặp bài toán âm thanh, radar, camera/video nhúng ngoài hiện trường -> nghĩ ngay tới DSP."
    },
    {
      "id": "c2-q15",
      "label": "Câu 15",
      "isEnglish": false,
      "question": "Cờ nào cho phép che các ngắt che được?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "DF",
        "OF",
        "IF",
        "CF"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "IF (Interrupt Flag - Cờ ngắt): khi IF = 1 CPU cho phép ngắt che được (INTR), khi IF = 0 CPU sẽ che (bỏ qua) các ngắt này.",
      "explanation": [
        "IF (Interrupt Flag) điều khiển việc CPU có chấp nhận tín hiệu ngắt từ chân INTR (maskable interrupt) hay không.",
        "Lệnh CLI (Clear Interrupt) đặt IF = 0 để che (tạm khóa) các ngắt che được.",
        "Lệnh STI (Set Interrupt) đặt IF = 1 để cho phép ngắt hoạt động trở lại.",
        "Lưu ý: Ngắt không che được (NMI) thì vẫn xảy ra bất chấp giá trị của IF."
      ],
      "cppCode": "// Trong lập trình hệ thống nhúng / kernel:\n// cli(); // IF = 0 -> Tắt ngắt để vào vùng găng (critical section)\n// ... thao tác dữ liệu nhạy cảm ...\n// sti(); // IF = 1 -> Bật lại ngắt",
      "cppNote": "Chữ I trong IF là Interrupt (Ngắt).",
      "examTip": "Nhớ nhanh: DF = Direction (hướng chuỗi), IF = Interrupt (ngắt), CF = Carry (nhớ), OF = Overflow (tràn có dấu)."
    },
    {
      "id": "c2-q16",
      "label": "Câu 16",
      "isEnglish": false,
      "question": "Lệnh nào cho kết quả tương đương đoạn chương trình sau:",
      "codeAsm": "xor ax, bx\nxor bx, ax\nxor ax, bx",
      "questionVi": "",
      "options": [
        "MOV BX, AX",
        "ADD AX, BX",
        "XCHG AX, BX",
        "OR AX, BX"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "3 lệnh XOR liên tiếp là thuật toán kinh điển dùng để hoán đổi giá trị AX và BX mà không cần biến tạm -> tương đương XCHG AX, BX.",
      "explanation": [
        "Đặt giá trị ban đầu AX = a, BX = b.",
        "Lệnh 1 (xor ax, bx): AX = a ^ b, BX = b.",
        "Lệnh 2 (xor bx, ax): BX = b ^ (a ^ b) = a (vì b ^ b = 0, a ^ 0 = a).",
        "Lệnh 3 (xor ax, bx): AX = (a ^ b) ^ a = b.",
        "Kết quả cuối: AX = b, BX = a — hai thanh ghi đã đổi chỗ cho nhau, tương đương lệnh XCHG AX, BX."
      ],
      "cppCode": "#include <iostream>\n#include <utility>\n\nint main() {\n    int ax = 10, bx = 25;\n    ax ^= bx; // xor ax, bx\n    bx ^= ax; // xor bx, ax\n    ax ^= bx; // xor ax, bx\n    // Kết quả giống hệt: std::swap(ax, bx); (XCHG AX, BX)\n    std::cout << \"ax=\" << ax << \", bx=\" << bx << '\\n'; // ax=25, bx=10\n    return 0;\n}",
      "cppNote": "Đây là mẹo phỏng vấn C/C++ kinh điển: swap 2 số nguyên không dùng biến tạm bằng phép XOR (^=).",
      "examTip": "Thấy mẫu a^=b; b^=a; a^=b (chú ý 2 thanh ghi khác nhau; nếu là 1 thanh ghi thì chỉ là xóa về 0) -> chọn ngay XCHG."
    },
    {
      "id": "c2-q17",
      "label": "Câu 17",
      "isEnglish": false,
      "question": "Chọn biểu diễn nhị phân của 74",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "10111001",
        "11101000",
        "01001010",
        "00001101"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "74 = 64 + 8 + 2 = 2^6 + 2^3 + 2^1 = 01001010b.",
      "explanation": [
        "Phân tích số 74 theo lũy thừa của 2: 74 = 64 + 8 + 2.",
        "64 = 2^6 (bit 6 = 1), 8 = 2^3 (bit 3 = 1), 2 = 2^1 (bit 1 = 1).",
        "Viết đủ 8 bit (từ bit 7 đến bit 0): 0100 1010.",
        "Kiểm tra nhanh: đây là số dương (bit 7 = 0) và là số chẵn (bit 0 = 0) -> loại A (âm, lẻ), B (âm), D (lẻ, = 13)."
      ],
      "cppCode": "#include <bitset>\n#include <iostream>\n\nint main() {\n    uint8_t n = 74;\n    std::cout << std::bitset<8>(n) << '\\n'; // 01001010\n    return 0;\n}",
      "cppNote": "Chỉ cần nhìn bit đầu (dương = 0) và bit cuối (chẵn = 0) là loại được 3 đáp án nhiễu chỉ trong 2 giây.",
      "examTip": "Luôn kiểm tra chẵn/lẻ (bit cuối) và dương/âm (bit đầu) trước khi tính chi tiết."
    },
    {
      "id": "c2-q18",
      "label": "Câu 18",
      "isEnglish": false,
      "question": "Thanh ghi nào sau đây chứa địa chỉ của đoạn mã?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "CS",
        "SS",
        "DS",
        "ES"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "CS (Code Segment) là thanh ghi đoạn chứa địa chỉ cơ sở của đoạn mã chương trình.",
      "explanation": [
        "Bộ vi xử lý 8086 có 4 thanh ghi đoạn 16-bit:",
        "CS (Code Segment): Đoạn mã (chứa các lệnh chương trình, kết hợp với IP).",
        "DS (Data Segment): Đoạn dữ liệu (chứa biến, mảng).",
        "SS (Stack Segment): Đoạn ngăn xếp (kết hợp với SP/BP).",
        "ES (Extra Segment): Đoạn dữ liệu phụ (thường làm đích trong lệnh chuỗi)."
      ],
      "cppCode": "// 4 phân vùng bộ nhớ tương ứng 4 thanh ghi đoạn:\n// CS -> Vùng chứa mã máy (code/text segment)\n// DS -> Vùng chứa biến toàn cục / tĩnh (data segment)\n// SS -> Vùng chứa biến cục bộ / gọi hàm (stack segment)\n// ES -> Vùng dữ liệu phụ (extra segment)",
      "cppNote": "Code = Mã lệnh -> Code Segment (CS).",
      "examTip": "Ghép đôi chữ cái đầu tiếng Anh: Code->CS, Data->DS, Stack->SS, Extra->ES."
    },
    {
      "id": "c2-q19",
      "label": "Câu 19",
      "isEnglish": false,
      "question": "Thanh ghi đoạn của vi xử lý Core i7 của Intel có kích thước là:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "64 bit",
        "32 bit",
        "16 bit",
        "20 bit"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Trên tất cả các thế hệ x86 từ 8086 (16-bit), 80386 (32-bit) cho đến Core i7 (64-bit), các thanh ghi đoạn (CS, DS, SS, ES, FS, GS) đều có kích thước 16 bit.",
      "explanation": [
        "Đây là câu hỏi đánh lừa rất hay gặp: nhiều bạn thấy Core i7 là CPU 64-bit nên chọn nhầm 64 bit!",
        "Thực tế trong kiến trúc x86/x86-64, các thanh ghi đa dụng được mở rộng từ 16-bit (AX) lên 32-bit (EAX) rồi 64-bit (RAX).",
        "Riêng các thanh ghi đoạn (CS, DS, SS, ES, FS, GS) từ thời 8086 đến 80386 và Core i7 vẫn giữ nguyên kích thước 16 bit (trong chế độ bảo vệ/64-bit chúng lưu chỉ số Segment Selector 16-bit trỏ vào bảng mô tả đoạn)."
      ],
      "cppCode": "// Trong kiến trúc x86-64 (Core i7):\n// uint64_t RAX, RBX, RCX, RDX; // Thanh ghi đa dụng: 64 bit\n// uint16_t CS, DS, SS, ES, FS, GS; // Thanh ghi đoạn: VẪN LÀ 16 BIT!",
      "cppNote": "Đừng đánh đồng độ rộng kiến trúc CPU (64-bit) với kích thước thanh ghi đoạn.",
      "examTip": "Hỏi kích thước thanh ghi ĐOẠN của bất kỳ CPU Intel x86 nào (8086, Pentium, Core i3/i5/i7) -> luôn chọn 16 bit!"
    },
    {
      "id": "c2-q20",
      "label": "Câu 20",
      "isEnglish": false,
      "question": "Cho 3 số theo chuẩn IEEE 754 (32-bit float). Sắp xếp các số theo thứ tự tăng dần:",
      "codeAsm": "A = 11000110111010101000000000000000\nB = 01000100110101100110000000000000\nC = 01000110111001001011100000000000",
      "questionVi": "",
      "options": [
        "A, B, C",
        "A, C, B",
        "B, A, C",
        "C, A, B"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "A có bit dấu = 1 (số âm = -30016), nhỏ nhất. B và C đều dương (bit dấu = 0), nhưng phần mũ của B (10001001 = 137) nhỏ hơn phần mũ của C (10001101 = 141) -> A < B < C.",
      "explanation": [
        "Chuẩn số thực 32-bit IEEE 754 gồm 3 phần: [1 bit Dấu S] | [8 bit Mũ E] | [23 bit Định trị M].",
        "Bước 1 — So sánh bit dấu S (bit đầu tiên bên trái):",
        "• A bắt đầu bằng 1 -> số ÂM (tính ra bằng -30016.0). Chắc chắn A nhỏ nhất!",
        "• B và C đều bắt đầu bằng 0 -> cả hai đều là số DƯƠNG.",
        "Bước 2 — So sánh 8 bit mũ E giữa hai số dương B và C:",
        "• Mũ của B là 10001001b = 137 (ứng với 2^(137-127) = 2^10; giá trị B = +1715.0).",
        "• Mũ của C là 10001101b = 141 (ứng với 2^(141-127) = 2^14; giá trị C = +29276.0).",
        "Vì 137 < 141 nên B < C. Vậy thứ tự tăng dần là A, B, C."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n#include <cstring>\n\nfloat bits_to_float(uint32_t bits) {\n    float f;\n    std::memcpy(&f, &bits, sizeof(f));\n    return f;\n}\n\nint main() {\n    float A = bits_to_float(0b11000110111010101000000000000000u); // -30016\n    float B = bits_to_float(0b01000100110101100110000000000000u); // +1715\n    float C = bits_to_float(0b01000110111001001011100000000000u); // +29276\n    std::cout << \"A=\" << A << \", B=\" << B << \", C=\" << C << '\\n';\n    return 0;\n}",
      "cppNote": "Một điểm hay của chuẩn IEEE 754: hai số dương chuẩn hóa có thể so sánh trực tiếp như số nguyên không dấu theo thứ tự từng bit từ trái sang phải!",
      "examTip": "Không cần đổi ra số thập phân mất thời gian! Chỉ cần soi bit dấu đầu tiên trước, rồi soi 8 bit mũ tiếp theo là ra ngay thứ tự."
    }
  ]
});
