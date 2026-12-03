window.VXL_CHAPTERS = window.VXL_CHAPTERS || [];
window.VXL_CHAPTERS.push({
  "id": "chapter-4",
  "number": 4,
  "title": "Chương 4: Kỹ thuật Vi xử lý – Phần 4 (x86 Assembly)",
  "subtitle": "Theo dõi từng dòng lệnh Assembly, Cờ SF/ZF/PF, XLAT, Stack & Nhảy có điều kiện",
  "sourceFile": "Bài tập KT Vi xử lý - phần 4 (1).docx",
  "questions": [
    {
      "id": "c4-q1",
      "label": "Câu 1",
      "isEnglish": false,
      "question": "Sau khi thực hiện các lệnh sau, giá trị của AH và AL là bao nhiêu?",
      "codeAsm": "MOV AH, 05h\nMOV AL, 03h\nXCHG AH, AL",
      "questionVi": "",
      "options": [
        "AH=AL=03h",
        "AH=AL=05h",
        "AH=03h; AL=05h",
        "AH=05h; AL=03h"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Lệnh XCHG AH, AL hoán đổi giá trị hai thanh ghi cho nhau, nên AH thành 03h và AL thành 05h.",
      "explanation": [
        "Dòng 1: AH = 05h.",
        "Dòng 2: AL = 03h.",
        "Dòng 3: XCHG AH, AL (Exchange) hoán đổi nội dung của AH và AL với nhau -> AH nhận 03h, AL nhận 05h."
      ],
      "cppCode": "#include <iostream>\n#include <utility>\n#include <cstdint>\n\nint main() {\n    uint8_t ah = 0x05; // MOV AH, 05h\n    uint8_t al = 0x03; // MOV AL, 03h\n    std::swap(ah, al); // XCHG AH, AL\n    std::cout << \"AH=\" << (int)ah << \", AL=\" << (int)al << '\\n'; // AH=3, AL=5\n    return 0;\n}",
      "cppNote": "XCHG (Exchange) hoạt động giống hệt std::swap(a, b) trong C++.",
      "examTip": "Đọc kỹ thứ tự AH và AL ở đáp án C (AH=03h; AL=05h) và D (AH=05h; AL=03h) để không khoanh nhầm."
    },
    {
      "id": "c4-q2",
      "label": "Câu 2",
      "isEnglish": false,
      "question": "Cho biết kết quả thực hiện của chương trình sau lệnh XLAT:",
      "codeAsm": ".Model small\n.Stack 100\n.Data\n    Dat DB 11h, 22h, 33h, 44h, 55h\n.Code\nMain proc\n    Mov AX, @data\n    Mov DS, AX\n    XOR AX, AX\n    MOV AL, 02h\n    LEA BX, Dat\n    XLAT\nMain Endp\nEnd Main",
      "questionVi": "",
      "options": [
        "AL = 22h",
        "AL = 33h",
        "AL = 44h",
        "AL = 55h"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "XLAT tra bảng theo công thức AL = DS:[BX + AL]. Với BX trỏ đầu mảng Dat và chỉ số AL = 02h, phần tử Dat[2] là 33h (đánh chỉ số từ 0).",
      "explanation": [
        "Mảng Dat DB 11h, 22h, 33h, 44h, 55h lưu các byte tại các chỉ số tính từ 0:",
        "Dat[0] = 11h, Dat[1] = 22h, Dat[2] = 33h, Dat[3] = 44h, Dat[4] = 55h.",
        "Lệnh LEA BX, Dat đặt BX trỏ tới địa chỉ đầu mảng (tương đương con trỏ mảng).",
        "Lệnh MOV AL, 02h đặt chỉ số cần tra cứu bằng 2.",
        "Lệnh XLAT (Translate) đọc byte tại địa chỉ BX + AL (không dấu) và gán đè vào chính thanh ghi AL -> AL = Dat[2] = 33h."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t Dat[] = {0x11, 0x22, 0x33, 0x44, 0x55};\n    uint8_t* bx = Dat; // LEA BX, Dat\n    uint8_t al = 0x02; // MOV AL, 02h\n\n    al = bx[al];       // XLAT: tra mảng tại chỉ số AL!\n    std::cout << std::hex << (int)al << '\\n'; // In ra: 33\n    return 0;\n}",
      "cppNote": "XLAT trong Assembly cực kỳ gọn gàng: nó tương đương đúng một dòng C++ là `al = table[al];` với `BX` là con trỏ `table`.",
      "examTip": "Mảng luôn bắt đầu từ chỉ số 0! Vậy AL = 02h lấy phần tử thứ 3 là 33h (đừng đếm từ 1 thành 22h)."
    },
    {
      "id": "c4-q4",
      "label": "Câu 4",
      "isEnglish": false,
      "question": "Tìm giá trị của thanh ghi AL sau đoạn chương trình sau (lưu ý đề gốc đánh số nhảy từ Câu 2 sang Câu 4):",
      "codeAsm": "MOV AX, 0FF34h\nMOV BX, 1234h\nCMP BX, AX\nJE RA\nMOV AL, 2\nRA: MOV AL, 4",
      "questionVi": "",
      "options": [
        "AL = 2",
        "AL = 4",
        "AL = 12h",
        "AL = 34h"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Dù có nhảy tới RA hay không nhảy, sau MOV AL, 2 không có lệnh JMP để thoát nên CPU vẫn chạy nối tiếp xuống dòng RA: MOV AL, 4 -> AL luôn bằng 4.",
      "explanation": [
        "BX = 1234h khác AX = FF34h nên lệnh CMP BX, AX bật ZF = 0 -> lệnh JE RA KHÔNG nhảy.",
        "Chương trình chạy tiếp dòng MOV AL, 2 (lúc này AL = 2).",
        "QUAN TRỌNG: Sau dòng MOV AL, 2 KHÔNG có lệnh JMP để nhảy qua nhãn RA!",
        "Nhãn RA: chỉ là điểm đánh dấu vị trí, không phải bức tường ngăn code. CPU tiếp tục chạy thẳng xuống dòng RA: MOV AL, 4 và ghi đè AL = 4."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t ax = 0xFF34, bx = 0x1234;\n    uint8_t al = ax & 0xFF;\n    if (bx == ax) goto RA; // Sai nên không nhảy\n    al = 2;                // Không có return/goto thoát ở đây!\nRA:\n    al = 4;                // Bị rơi thẳng xuống đây (fall-through)!\n    std::cout << (int)al << '\\n'; // In ra: 4\n    return 0;\n}",
      "cppNote": "Hiện tượng này giống quên `break;` trong switch-case hoặc không có `else` sau `goto` trong C++!",
      "examTip": "Đây là bẫy kinh điển ở các bài có nhãn (label): luôn kiểm tra xem trước nhãn tiếp theo có lệnh JMP nhảy tránh nó hay không!"
    },
    {
      "id": "c4-q5",
      "label": "Câu 5",
      "isEnglish": false,
      "question": "Cho SF = 0, ZF = 0. Tìm SF và ZF sau khi thực hiện đoạn chương trình sau (ký hiệu 2lo trong đề gốc là số 2 thập phân):",
      "codeAsm": "MOV AX, 1221h\nMOV BX, 0AB23h\nMOV CL, 2\nXCHG AL, BH\nSAR AL, CL\nSHL BH, CL\nCMP AH, BL",
      "questionVi": "",
      "options": [
        "SF = 0, ZF = 0",
        "SF = 0, ZF = 1",
        "SF = 1, ZF = 0",
        "SF = 1, ZF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Lệnh cuối cùng quyết định cờ là CMP AH, BL. Trong suốt đoạn code, AH giữ nguyên 12h và BL giữ nguyên 23h. Tính 12h - 23h = EFh (âm, khác 0) -> SF = 1, ZF = 0.",
      "explanation": [
        "Phân tách 4 byte ban đầu: AH = 12h, AL = 21h, BH = ABh, BL = 23h.",
        "Nhìn nhanh câu lệnh cuối cùng: CMP AH, BL (tính AH - BL rồi cập nhật SF, ZF).",
        "Kiểm tra xem AH và BL có bị các lệnh ở giữa sửa không: XCHG AL, BH; SAR AL, CL; SHL BH, CL chỉ đụng tới AL, BH, CL — hoàn toàn KHÔNG động chạm tới AH và BL!",
        "Vậy ở dòng cuối vẫn có AH = 12h (18) và BL = 23h (35).",
        "Tính phép trừ 8-bit: 12h - 23h = 18 - 35 = -17 = EFh = 1110 1111b.",
        "Kết quả khác 0 -> ZF = 0; bit 7 (bit dấu) của EFh bằng 1 -> SF = 1."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t ah = 0x12, al = 0x21, bh = 0xAB, bl = 0x23;\n    uint8_t cl = 2;\n    std::swap(al, bh);\n    al = (uint8_t)((int8_t)al >> cl); // SAR AL, CL\n    bh = (uint8_t)(bh << cl);         // SHL BH, CL\n\n    uint8_t res = ah - bl; // CMP AH, BL: 0x12 - 0x23 = 0xEF\n    bool SF = (res & 0x80) != 0; // 1\n    bool ZF = (res == 0);        // 0\n    std::cout << \"SF=\" << SF << \", ZF=\" << ZF << '\\n';\n    return 0;\n}",
      "cppNote": "Mẹo giải nhanh dạng bài hỏi cờ ở cuối chương trình: xem lệnh CUỐI CÙNG dùng thanh ghi nào rồi truy ngược xem chúng có bị sửa ở giữa không!",
      "examTip": "Chữ '2lo' trong file đề gốc là lỗi gõ từ '2 (10)' hoặc số 2; may mắn là AH và BL thậm chí không dùng đến CL nên kết quả chắc chắn là SF = 1, ZF = 0."
    },
    {
      "id": "c4-q6",
      "label": "Câu 6",
      "isEnglish": false,
      "question": "Cho SF = 0, ZF = 0. Tìm SF và ZF sau khi thực hiện đoạn chương trình sau:",
      "codeAsm": "     MOV AX, 1221h\n     MOV BX, 0AB23h\n     MOV DX, 2122h\n     CMP DH, AL\n     JE SS1\nSS2: INC DL\nSS1: CMP DL, BL",
      "questionVi": "",
      "options": [
        "SF = 0, ZF = 0",
        "SF = 0, ZF = 1",
        "SF = 1, ZF = 0",
        "SF = 1, ZF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "DH = 21h bằng AL = 21h nên JE SS1 nhảy bỏ qua lệnh INC DL. Tại SS1, CMP DL, BL tính 22h - 23h = FFh (-1) -> SF = 1, ZF = 0.",
      "explanation": [
        "Khởi tạo: AL = 21h, BL = 23h, DH = 21h, DL = 22h.",
        "Lệnh CMP DH, AL so sánh 21h với 21h -> bằng nhau (ZF = 1).",
        "Lệnh JE SS1 thấy ZF = 1 nên NHẢY thẳng tới nhãn SS1, bỏ qua dòng SS2: INC DL (vì thế DL vẫn là 22h).",
        "Tại SS1: CMP DL, BL tính 22h - 23h = FFh = 1111 1111b.",
        "Kết quả khác 0 -> ZF = 0; bit 7 của FFh bằng 1 -> SF = 1."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t al = 0x21, bl = 0x23, dh = 0x21, dl = 0x22;\n    if (dh == al) goto SS1; // 0x21 == 0x21 -> nhảy!\n    dl++;                   // Bị bỏ qua\nSS1:\n    uint8_t res = dl - bl;  // 0x22 - 0x23 = 0xFF\n    bool SF = (res & 0x80) != 0; // 1\n    bool ZF = (res == 0);        // 0\n    std::cout << \"SF=\" << SF << \", ZF=\" << ZF << '\\n';\n    return 0;\n}",
      "cppNote": "Trong C++, đoạn lệnh trên là `if (dh != al) dl++;` rồi tính hiệu `dl - bl`.",
      "examTip": "Kiểm tra kỹ nhãn: JE SS1 nhảy qua INC DL nên DL không tăng lên 23h."
    },
    {
      "id": "c4-q7",
      "label": "Câu 7",
      "isEnglish": false,
      "question": "Cho SF = 0, ZF = 0. Tìm SF và ZF sau khi thực hiện đoạn chương trình sau:",
      "codeAsm": "     MOV AX, 1221h\n     MOV BX, 0AB23h\n     MOV DX, 2122h\n     CMP DH, AL\n     JE SS1\nSS2: INC DL\nSS1: CMP DL, BL\n     JNE RA1\n     JE RA2\nRA1: CMP AL, AH\nRA2: CMP BL, BH",
      "questionVi": "",
      "options": [
        "SF = 0, ZF = 0",
        "SF = 0, ZF = 1",
        "SF = 1, ZF = 0",
        "SF = 1, ZF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Chương trình nhảy tới RA1, rồi KHÔNG có JMP nên chạy xuyên xuống RA2: CMP BL, BH. Phép trừ 23h - ABh = 78h = 01111000b có bit 7 = 0 và khác 0 -> SF = 0, ZF = 0!",
      "explanation": [
        "Bước 1: DH = 21h == AL = 21h -> JE SS1 nhảy qua INC DL (DL giữ nguyên 22h).",
        "Bước 2: Tại SS1, CMP DL, BL tính 22h - 23h != 0 -> JNE RA1 nhảy tới nhãn RA1.",
        "Bước 3 (BẪY FALL-THROUGH): Tại RA1 chạy CMP AL, AH, nhưng ngay sau RA1 KHÔNG có lệnh JMP để thoát! Do đó CPU tự động rơi thẳng xuống dòng cuối RA2: CMP BL, BH.",
        "Bước 4 (BẪY TRÀN SỐ ÂM & CỜ SF): Tại RA2 có BL = 23h (35) và BH = ABh (171). Tính 23h - ABh trong 8-bit:",
        "23h + (100h - ABh) = 23h + 55h = 78h = 0111 1000b.",
        "Chú ý cực quan trọng: dù phép trừ có dấu 35 - (-85) = +120 khớp (hoặc không dấu 35 - 171 là âm nếu hiểu 16-bit), trên thanh ghi 8-bit kết quả nhị phân là 78h = 0111 1000b. Bit 7 (MSB) của 78h bằng 0 -> SF = 0, và 78h != 0 -> ZF = 0!"
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t al = 0x21, ah = 0x12, bl = 0x23, bh = 0xAB, dh = 0x21, dl = 0x22;\n    if (dh == al) goto SS1;\n    dl++;\nSS1:\n    if (dl != bl) goto RA1;\n    goto RA2;\nRA1:\n    // CMP AL, AH (không có jump thoát bên dưới!)\nRA2:\n    uint8_t res = bl - bh; // 0x23 - 0xAB = 0x78 (0111 1000b)\n    bool SF = (res & 0x80) != 0; // Bit 7 của 0x78 là 0 -> SF = 0!\n    bool ZF = (res == 0);        // 0x78 != 0         -> ZF = 0!\n    std::cout << \"res=0x\" << std::hex << (int)res << \" SF=\" << SF << \" ZF=\" << ZF << '\\n';\n    return 0;\n}",
      "cppNote": "Cờ SF KHÔNG bao giờ suy đoán bằng 'số nhỏ trừ số lớn chắc ra âm': trong hệ 8-bit, 23h - ABh = 78h (dương, bit 7 = 0) vì vượt qua -128 quay vòng sang +120!",
      "examTip": "Luôn tính hẳn kết quả nhị phân/hexa 8-bit của phép trừ (23h - ABh = 78h) để soi chính xác bit 7 cho SF!"
    },
    {
      "id": "c4-q8",
      "label": "Câu 8",
      "isEnglish": false,
      "question": "Cho PF = 0, ZF = 0. Tìm PF và ZF sau khi thực hiện đoạn chương trình sau (lưu ý: 4 đáp án trong đề gốc ghi SF/ZF):",
      "codeAsm": "     MOV AX, 1221h\n     MOV BX, 0AB23h\n     MOV DX, 2122h\n     TEST DH, AL\n     JZ SS1\nSS2: INC DL\nSS1: CMP DL, BL",
      "questionVi": "",
      "options": [
        "SF = 0, ZF = 0",
        "SF = 0, ZF = 1",
        "SF = 1, ZF = 0",
        "SF = 1, ZF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "TEST DH, AL (21h & 21h = 21h != 0) nên JZ không nhảy -> INC DL tăng DL từ 22h lên 23h. Tại SS1, CMP DL, BL tính 23h - 23h = 00h -> ZF = 1, SF = 0 (và PF = 1).",
      "explanation": [
        "Khởi tạo: AL = 21h, BL = 23h, DH = 21h, DL = 22h.",
        "Lệnh TEST DH, AL thực hiện phép AND: 21h & 21h = 21h != 0 -> cờ Zero ZF = 0.",
        "Vì ZF = 0 nên lệnh JZ SS1 (nhảy khi bằng 0) KHÔNG nhảy! Chương trình chạy vào SS2: INC DL -> DL tăng từ 22h lên 23h.",
        "Tiếp theo chạy SS1: CMP DL, BL tính 23h - 23h = 00h.",
        "Với kết quả 00h = 0000 0000b: ZF = 1 (bằng 0), SF = 0 (bit dấu = 0), và PF = 1 (có 0 bit 1 — số chẵn)."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t al = 0x21, bl = 0x23, dh = 0x21, dl = 0x22;\n    if ((dh & al) == 0) goto SS1; // 0x21 & 0x21 = 0x21 != 0 -> không nhảy\n    dl++;                         // DL = 0x22 + 1 = 0x23\nSS1:\n    uint8_t res = dl - bl;        // 0x23 - 0x23 = 0x00\n    bool SF = (res & 0x80) != 0;  // 0\n    bool ZF = (res == 0);         // 1\n    bool PF = true;               // 0x00 có 0 bit '1' (chẵn) -> PF = 1\n    std::cout << \"SF=\" << SF << \" ZF=\" << ZF << \" PF=\" << PF << '\\n';\n    return 0;\n}",
      "cppNote": "Khác với Câu 6 dùng CMP DH, AL (so sánh 21h - 21h = 0 -> nhảy), câu này dùng TEST DH, AL (AND 21h & 21h = 21h != 0 -> không nhảy) nên DL mới được cộng 1!",
      "examTip": "Lưu ý lỗi đánh máy của đề gốc: câu hỏi ghi 'Tìm PF và ZF' nhưng 4 đáp án lại in 'SF = ..., ZF = ...'. Theo đúng đáp án in trên đề thì SF = 0, ZF = 1 (B); còn nếu giảng viên sửa chữ SF thành PF thì kết quả vẫn là PF = 1, ZF = 1."
    },
    {
      "id": "c4-q9",
      "label": "Câu 9",
      "isEnglish": false,
      "question": "Cho SF = 0, ZF = 0. Tìm SF và ZF sau khi thực hiện đoạn chương trình sau:",
      "codeAsm": "     MOV AX, 1221h\n     MOV BX, 0AB23h\n     MOV DX, 2122h\n     CMP DH, AL\n     JE SS1\nSS2: INC DL\nSS1: CMP DL, BL\n     JNE RA1\n     JE RA2\nRA1: TEST AL, AH\nRA2: TEST BL, BH",
      "questionVi": "",
      "options": [
        "SF = 0, ZF = 0",
        "SF = 0, ZF = 1",
        "SF = 1, ZF = 0",
        "SF = 1, ZF = 1"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Luồng chạy giống Câu 7 và rơi xuống dòng cuối RA2: TEST BL, BH. Tính 23h & ABh = 23h = 00100011b (bit 7 = 0, khác 0) -> SF = 0, ZF = 0.",
      "explanation": [
        "Tương tự Câu 7: DH == AL -> nhảy tới SS1 (DL = 22h != BL = 23h) -> nhảy tới RA1 -> chạy tiếp không có JMP nên rơi thẳng xuống RA2: TEST BL, BH.",
        "Thực hiện TEST BL, BH (BL = 23h, BH = ABh):",
        "Đổi ra nhị phân: 23h = 0010 0011b; ABh = 1010 1011b.",
        "AND từng bit: 0010 0011 & 1010 1011 = 0010 0011b (= 23h).",
        "Kết quả 23h khác 0 -> ZF = 0; bit 7 bằng 0 -> SF = 0."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t bl = 0x23, bh = 0xAB;\n    uint8_t res = bl & bh;       // TEST BL, BH -> 0x23\n    bool SF = (res & 0x80) != 0; // 0\n    bool ZF = (res == 0);        // 0\n    std::cout << \"res=0x\" << std::hex << (int)res << \" SF=\" << SF << \" ZF=\" << ZF << '\\n';\n    return 0;\n}",
      "cppNote": "Phép TEST chính là toán tử & trong C++ nhưng chỉ lấy cờ mà không gán lại vào biến.",
      "examTip": "Với phép TEST (AND), nếu cả hai số không cùng có bit 7 = 1 thì SF chắc chắn = 0 (ở đây BL=23h có bit 7 = 0 nên 23h & bất kỳ số nào cũng có bit 7 = 0!)."
    },
    {
      "id": "c4-q10",
      "label": "Câu 10",
      "isEnglish": false,
      "question": "Đoạn chương trình sau làm nhiệm vụ gì:",
      "codeAsm": "     MOV CX, 0FFFFh\nLAP: XOR AX, AX\n     XOR BX, BX\n     NOP\n     LOOP LAP",
      "questionVi": "",
      "options": [
        "Tạo độ trễ",
        "Xóa AX",
        "Xóa BX",
        "Cả 3 đáp án trên"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Đoạn code lặp 65535 (FFFFh) lần các lệnh XOR AX, AX (xóa AX), XOR BX, BX (xóa BX) và NOP (không làm gì, tốn thời gian) -> vừa xóa AX, xóa BX, vừa tạo độ trễ.",
      "explanation": [
        "XOR AX, AX đưa AX về 0 (xóa AX).",
        "XOR BX, BX đưa BX về 0 (xóa BX).",
        "NOP (No Operation) không thay đổi dữ liệu, chỉ tiêu tốn chu kỳ CPU; kết hợp với vòng lặp MOV CX, 0FFFFh / LOOP LAP lặp 65.535 lần dùng để tạo khoảng thời gian trễ (delay).",
        "Vì thực hiện đồng thời cả 3 việc trên nên chọn D."
      ],
      "cppCode": "// Ý nghĩa tương đương trong C++ nhúng:\nuint16_t ax, bx;\nfor (uint16_t cx = 0xFFFF; cx > 0; cx--) {\n    ax = 0; // XOR AX, AX (Xóa AX)\n    bx = 0; // XOR BX, BX (Xóa BX)\n    // NOP: tốn vài chu kỳ CPU để tạo độ trễ (delay)\n}",
      "cppNote": "Trong lập trình vi điều khiển / Assembly cũ, vòng lặp rỗng với NOP là cách phổ biến nhất để tạo hàm delay.",
      "examTip": "Thấy NOP kết hợp vòng lặp CX = 0FFFFh -> chắc chắn có mục đích tạo độ trễ, cộng thêm XOR xóa AX, BX nên chọn 'Cả 3 đáp án trên'."
    },
    {
      "id": "c4-q11",
      "label": "Câu 11",
      "isEnglish": false,
      "question": "Tìm AL sau đoạn chương trình sau:",
      "codeAsm": "ORG 100h\nMOV AX, 1234 ;04D2h\nMOV BX, 5678 ;162Eh\nMOV CX, 2468 ;09A4h\nMOV DX, 1357 ;054Dh\nSTART:\n    PUSH AX\n    PUSH BX\n    PUSH CX\n    PUSH DX\n    ADD AX, BX\n    DEC CX\n    POP BX\n    DIV BL\n    POP BX\n    ADD AX, BX\n    POP CX\n    INC CX\n    POP DX\n    SUB DX, AX\n    MUL DL\n    RET",
      "questionVi": "",
      "options": [
        "AL = 109",
        "AL = 119",
        "AL = 129",
        "AL = 139"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Theo dõi đúng LIFO của stack và phép chia 8-bit DIV BL / nhân 8-bit MUL DL: kết quả cuối cùng AX = D281h, suy ra AL = 81h = 129.",
      "explanation": [
        "1. Khởi tạo: AX = 1234 (04D2h), BX = 5678 (162Eh), CX = 2468 (09A4h), DX = 1357 (054Dh).",
        "2. Đẩy lần lượt vào Stack (từ đáy lên đỉnh): [04D2h, 162Eh, 09A4h, 054Dh].",
        "3. ADD AX, BX -> AX = 1234 + 5678 = 6912 (1B00h).",
        "4. POP BX -> lấy đỉnh stack (054Dh) vào BX, nên BL = 4Dh = 77.",
        "5. DIV BL (chia 8-bit): lấy AX chia BL -> 6912 / 77 = thương AL = 89 (59h), dư AH = 59 (3Bh). Vậy AX = 3B59h.",
        "6. POP BX -> lấy 09A4h (2468) vào BX; ADD AX, BX -> AX = 3B59h + 09A4h = 44FDh. Lúc này AL = FDh = 253.",
        "7. POP CX (162Eh), INC CX (162Fh). Tiếp theo POP DX -> lấy 04D2h (1234) vào DX.",
        "8. SUB DX, AX -> DX = 04D2h - 44FDh = BFD5h (mod 65536). Suy ra DL = D5h = 213.",
        "9. MUL DL (nhân không dấu 8-bit): AX = AL × DL = 253 × 213 = 53.889 = D281h.",
        "10. Byte thấp AL = 81h = 8×16 + 1 = 129!"
      ],
      "cppCode": "#include <iostream>\n#include <stack>\n#include <cstdint>\n\nint main() {\n    uint16_t ax = 1234, bx = 5678, cx = 2468, dx = 1357;\n    std::stack<uint16_t> st;\n    st.push(ax); st.push(bx); st.push(cx); st.push(dx);\n\n    ax += bx; cx--;\n    bx = st.top(); st.pop(); // 0x054D -> BL = 77\n    uint8_t al = ax / (bx & 0xFF); // 6912 / 77 = 89\n    uint8_t ah = ax % (bx & 0xFF); // 59\n    ax = ((uint16_t)ah << 8) | al; // 0x3B59\n\n    bx = st.top(); st.pop(); // 0x09A4\n    ax += bx;                // 0x44FD -> AL = 253\n    cx = st.top(); st.pop(); cx++;\n    dx = st.top(); st.pop(); // 0x04D2\n    dx -= ax;                // 0xBFD5 -> DL = 213\n\n    ax = (uint16_t)(ax & 0xFF) * (uint16_t)(dx & 0xFF); // 253 * 213 = 53889 (0xD281)\n    std::cout << \"AL = \" << (ax & 0xFF) << '\\n';        // In ra: AL = 129\n    return 0;\n}",
      "cppNote": "Cực kỳ chú ý hai lệnh 8-bit: DIV BL chia AX cho BL (thương vào AL, dư vào AH) và MUL DL nhân AL với DL (kết quả vào AX).",
      "examTip": "Bài dài nhưng rất có quy luật: cứ dùng std::stack viết nháp 4 giá trị stack ra giấy và gạch từng giá trị mỗi khi POP."
    },
    {
      "id": "c4-q12",
      "label": "Câu 12",
      "isEnglish": false,
      "question": "Tìm DL sau đoạn chương trình sau:",
      "codeAsm": "ORG 100h\nMOV DX, 1234 ;04D2h\nMOV AX, 5678 ;162Eh\nMOV BX, 2468 ;09A4h\nMOV CX, 1357 ;054Dh\nSTART:\n    ADD AL, BH\n    SUB BL, AH\n    CMP AL, BL\n    JA TA1\n    JB TA2\n    XOR DX, CX\n    JMP OK\nTA1: AND DX, CX\n    JMP OK\nTA2: OR CX, DX\nOK: ret",
      "questionVi": "",
      "options": [
        "210",
        "20",
        "14",
        "34"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "AL = 37h (55) nhỏ hơn không dấu so với BL = 8Eh (142), nên JB TA2 nhảy tới OR CX, DX. Lệnh này chỉ đổi CX, giữ nguyên DX = 04D2h -> DL = D2h = 210.",
      "explanation": [
        "Khởi tạo: DX = 04D2h (DL = D2h = 210), AX = 162Eh (AH = 16h, AL = 2Eh), BX = 09A4h (BH = 09h, BL = A4h), CX = 054Dh.",
        "1. ADD AL, BH: AL = 2Eh + 09h = 37h (= 55).",
        "2. SUB BL, AH: BL = A4h - 16h = 8Eh (= 142 không dấu).",
        "3. CMP AL, BL so sánh AL (37h = 55) và BL (8Eh = 142).",
        "4. Chú ý lệnh nhảy JA (Above) và JB (Below) dùng cho số KHÔNG DẤU (unsigned)! Vì 55 < 142 nên JB TA2 được thực hiện.",
        "5. Tại TA2: lệnh OR CX, DX lưu kết quả vào thanh ghi đích CX, KHÔNG làm thay đổi DX!",
        "6. Do đó DX vẫn giữ nguyên giá trị ban đầu 04D2h -> DL = D2h = 13×16 + 2 = 210."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t dx = 1234; // 0x04D2 -> DL = 0xD2 = 210\n    uint16_t ax = 5678; // 0x162E\n    uint16_t bx = 2468; // 0x09A4\n    uint16_t cx = 1357; // 0x054D\n\n    uint8_t al = (ax & 0xFF) + (bx >> 8);   // 0x2E + 0x09 = 0x37 (55)\n    uint8_t bl = (bx & 0xFF) - (ax >> 8);   // 0xA4 - 0x16 = 0x8E (142)\n\n    if (al > bl)       dx &= cx; // JA TA1 (không dấu)\n    else if (al < bl)  cx |= dx; // JB TA2 (55 < 142 -> chạy nhánh này, DX không đổi!)\n    else               dx ^= cx;\n\n    std::cout << \"DL = \" << (dx & 0xFF) << '\\n'; // In ra: DL = 210\n    return 0;\n}",
      "cppNote": "Điểm hay của câu này: người mới hay tưởng 8Eh là số âm (-114) nên chọn JA, nhưng JA/JB luôn so sánh không dấu (uint8_t) nên 55 < 142!",
      "examTip": "Nhớ phân biệt: JA/JB = không dấu (Above/Below); JG/JL = có dấu (Greater/Less). Ngoài ra OR CX, DX chỉ sửa CX chứ không sửa DX."
    }
  ]
});
