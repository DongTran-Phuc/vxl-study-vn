window.VXL_CHAPTERS = window.VXL_CHAPTERS || [];
window.VXL_CHAPTERS.push({
  "id": "chapter-1",
  "number": 1,
  "title": "Chương 1: Kỹ thuật Vi xử lý – Phần 1",
  "subtitle": "Cơ bản 8086/8088, Chế độ địa chỉ, Ngăn xếp, Cổng I/O & Tập lệnh",
  "sourceFile": "Bài tập kĩ thuật vi xử lý - Phần 1.docx",
  "questions": [
    {
      "id": "c1-q1",
      "label": "Câu 1",
      "isEnglish": false,
      "question": "Lệnh nào sau đây không thuộc vào nhóm chuyển dữ liệu:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "LEA",
        "MOV",
        "XCHG",
        "ADD"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "ADD là lệnh cộng số học (thuộc nhóm lệnh Số học), không phải nhóm chuyển dữ liệu.",
      "explanation": [
        "Trong hợp ngữ x86 (8086/8088), các lệnh được chia thành các nhóm chức năng như: chuyển dữ liệu, số học, logic, dịch/quay, điều khiển luồng.",
        "MOV (Move): Sao chép giá trị từ toán hạng nguồn sang đích.",
        "XCHG (Exchange): Hoán đổi giá trị hai toán hạng cho nhau.",
        "LEA (Load Effective Address): Nạp địa chỉ hiệu dụng (offset) của ô nhớ vào thanh ghi.",
        "ADD (Addition): Cộng hai số thông qua khối ALU và làm thay đổi cờ trạng thái -> thuộc nhóm lệnh Số học."
      ],
      "cppCode": "#include <cstdint>\n#include <utility>\n\nint main() {\n    uint16_t ax = 10, bx = 20, mem = 99;\n\n    ax = bx;              // MOV AX, BX   (Chuyển dữ liệu)\n    std::swap(ax, bx);    // XCHG AX, BX  (Trao đổi dữ liệu)\n    uint16_t* ptr = &mem; // LEA BX, mem  (Nạp địa chỉ)\n\n    ax = ax + bx;         // ADD AX, BX   --> Nhóm SỐ HỌC!\n    return 0;\n}",
      "cppNote": "Cứ thấy MOV, XCHG, LEA, PUSH, POP, IN, OUT, XLAT là nhóm chuyển dữ liệu; ADD, SUB, MUL, DIV, INC, DEC là nhóm số học.",
      "examTip": "Đừng bị lừa bởi LEA: dù trong ngoặc vuông có phép cộng như LEA BX, [SI+4], nó vẫn chỉ là lấy địa chỉ (chuyển dữ liệu) và KHÔNG làm thay đổi cờ."
    },
    {
      "id": "c1-q2",
      "label": "Câu 2",
      "isEnglish": false,
      "question": "Khi khởi động, vi xử lý sẽ đọc dữ liệu ở đâu trước?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Ở đĩa cứng",
        "RAM",
        "Đĩa khởi động",
        "ROM-BIOS"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Khi vừa cấp điện, RAM hoàn toàn trống nên CPU 8086 luôn nhảy tới ROM-BIOS trước để kiểm tra phần cứng và nạp hệ điều hành.",
      "explanation": [
        "RAM là bộ nhớ khả biến (volatile): mất điện là mất sạch dữ liệu, nên lúc mới bật máy RAM chưa có chương trình gì.",
        "CPU chưa biết đọc ổ cứng thế nào nếu chưa có trình điều khiển cơ bản (BIOS).",
        "Theo thiết kế phần cứng 8086/8088, khi nhận tín hiệu RESET, thanh ghi CS tự đặt thành FFFFh và IP = 0000h, trỏ tới địa chỉ vật lý FFFF0h nằm trong chip ROM-BIOS.",
        "ROM-BIOS chạy POST (kiểm tra phần cứng) rồi mới tìm bootloader ở đĩa khởi động / đĩa cứng để nạp vào RAM."
      ],
      "cppCode": "// Mô phỏng thứ tự khởi động khi CPU vừa RESET:\nvoid cpu_reset() {\n    uint16_t CS = 0xFFFF;\n    uint16_t IP = 0x0000;\n    uint32_t first_addr = (CS << 4) + IP; // 0xFFFF0 nằm trong ROM-BIOS\n    // 1. Đọc ROM-BIOS (POST)\n    // 2. Nạp Bootloader từ đĩa vào RAM\n    // 3. Chạy hệ điều hành trên RAM\n}",
      "cppNote": "Hãy hình dung ROM-BIOS giống như hàm main() đầu tiên được ghi cứng vào chip trên mainboard để đánh thức RAM và ổ cứng.",
      "examTip": "Nhớ cặp thanh ghi khởi động của 8086: CS:IP = FFFFh:0000h -> địa chỉ vật lý FFFF0h nằm trong ROM-BIOS."
    },
    {
      "id": "c1-q3",
      "label": "Câu 3",
      "isEnglish": false,
      "question": "Khi dùng chế độ địa chỉ tương đối cơ sở thì kích thước của giá trị dịch chuyển được xác định từ đâu:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "Trường MOD",
        "Trường R/M",
        "Mã lệnh",
        "Trường REG"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Trường MOD (2 bit) trong byte MOD-REG-R/M quy định kích thước của độ dịch chuyển (displacement): 0 byte, 1 byte (8-bit) hoặc 2 byte (16-bit).",
      "explanation": [
        "Lệnh x86 dùng byte thứ hai gọi là byte ModR/M gồm 3 trường: MOD (2 bit) | REG (3 bit) | R/M (3 bit).",
        "REG xác định thanh ghi nguồn/đích; R/M xác định thanh ghi cơ sở/chỉ số như [BX], [BP], [SI], [DI].",
        "Riêng trường MOD (2 bit) quyết định chế độ và kích thước độ dịch chuyển (displacement) đi kèm sau lệnh:",
        "MOD = 00: không có dịch chuyển (0 byte); MOD = 01: dịch chuyển 8-bit có dấu (1 byte); MOD = 10: dịch chuyển 16-bit (2 byte); MOD = 11: toán hạng thanh ghi."
      ],
      "cppCode": "// Giải mã 2 bit MOD trong byte ModR/M:\nint get_disp_size_bytes(uint8_t mod_reg_rm) {\n    uint8_t mod = (mod_reg_rm >> 6) & 0b11;\n    if (mod == 0b00) return 0; // Ví dụ: MOV AL, [BX]\n    if (mod == 0b01) return 1; // Ví dụ: MOV AL, [BX + 50h]\n    if (mod == 0b10) return 2; // Ví dụ: MOV AL, [BX + 1000h]\n    return 0;                  // mod == 0b11: thanh ghi với thanh ghi\n}",
      "cppNote": "MOD (Mode) = chế độ độ dời: 00 (không dời), 01 (dời 1 byte), 10 (dời 2 byte).",
      "examTip": "Câu hỏi nhắc tới kích thước giá trị dịch chuyển (displacement) trong mã máy x86 -> chọn ngay Trường MOD."
    },
    {
      "id": "c1-q4",
      "label": "Câu 4",
      "isEnglish": false,
      "question": "Cờ nào xác định hướng tăng/giảm chỉ số của các lệnh chuyển xâu ký tự:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "OF",
        "CF",
        "DF",
        "IF"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "DF (Direction Flag - Cờ hướng) quyết định SI và DI tự tăng (DF=0) hay tự giảm (DF=1) sau mỗi bước xử lý xâu ký tự.",
      "explanation": [
        "Các lệnh xử lý chuỗi như MOVSB, LODSB, STOSB, CMPSB tự động thay đổi con trỏ nguồn SI và đích DI sau mỗi phần tử.",
        "Nếu DF = 0 (lệnh CLD - Clear Direction): SI, DI tự TĂNG (duyệt từ trái sang phải, như i++).",
        "Nếu DF = 1 (lệnh STD - Set Direction): SI, DI tự GIẢM (duyệt từ phải sang trái, như i--).",
        "Các cờ còn lại: OF (cờ tràn số có dấu), CF (cờ nhớ không dấu), IF (cờ cho phép ngắt)."
      ],
      "cppCode": "// Mô phỏng lệnh chuỗi MOVSB (copy 1 byte từ DS:SI sang ES:DI):\nvoid movsb(uint8_t* src, uint8_t* dst, int& si, int& di, bool DF) {\n    dst[di] = src[si];\n    int step = (DF == 0) ? +1 : -1; // DF=0: tăng, DF=1: giảm\n    si += step;\n    di += step;\n}",
      "cppNote": "Chữ D trong DF là Direction (Hướng). Tương ứng với i++ hay i-- trong vòng lặp C++.",
      "examTip": "Nhớ bộ 3 cờ điều khiển của 8086: DF (hướng chuỗi), IF (ngắt), TF (bẫy chạy từng bước)."
    },
    {
      "id": "c1-q5",
      "label": "Câu 5",
      "isEnglish": false,
      "question": "Cho IP = 0001h, DS = 0100h, SS = 0002h, BP = 0100h. Địa chỉ vật lý của ô nhớ được truy cập trong lệnh : MOV AL,[BP + 3] là:",
      "codeAsm": "MOV AL, [BP + 3]",
      "questionVi": "",
      "options": [
        "00113h",
        "01103h",
        "00123h",
        "Cả 3 phương án trên"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Vì có BP trong [BP + 3], CPU dùng đoạn ngăn xếp SS = 0002h chứ không dùng DS. Địa chỉ vật lý = 0002h × 16 + 0100h + 3 = 00123h.",
      "explanation": [
        "Quy tắc đoạn mặc định của 8086: Khi toán hạng bộ nhớ dùng BP (Base Pointer), thanh ghi đoạn mặc định là SS (Stack Segment), KHÔNG phải DS!",
        "Công thức địa chỉ vật lý 20-bit: Physical = Segment × 10h + Offset (tức dịch trái Segment 1 chữ số hexa rồi cộng Offset).",
        "Ở đây: Segment = SS = 0002h -> SS × 10h = 00020h.",
        "Offset = BP + 3 = 0100h + 0003h = 0103h.",
        "Địa chỉ vật lý = 00020h + 0103h = 00123h. (Đáp án bẫy 01103h là do người giải lấy nhầm DS = 0100h)."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t DS = 0x0100, SS = 0x0002, BP = 0x0100;\n    uint16_t offset = BP + 3; // 0x0103\n\n    // Bẫy: [BP + 3] dùng SS, KHÔNG dùng DS!\n    uint32_t physical_addr = ((uint32_t)SS << 4) + offset;\n    // (0x0002 << 4) + 0x0103 = 0x00020 + 0x0103 = 0x00123\n    std::cout << std::hex << physical_addr << '\\n'; // In ra: 123\n    return 0;\n}",
      "cppNote": "Trong C++, phép dịch trái << 4 tương đương nhân 16 (hoặc nhân 10h trong hệ hexa: thêm một số 0 vào cuối).",
      "examTip": "Thấy BP trong ngoặc vuông [...] -> dùng SS ngay! Thấy BX, SI, DI (không có BP) -> dùng DS."
    },
    {
      "id": "c1-q6",
      "label": "Câu 6",
      "isEnglish": false,
      "question": "Đâu là địa chỉ của đỉnh stack:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "SS:SP",
        "CS:IP",
        "DS:1000h",
        "Không có"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Đỉnh ngăn xếp (Top of Stack) trong chế độ thực 16-bit luôn được trỏ bởi cặp SS:SP (Stack Segment : Stack Pointer).",
      "explanation": [
        "Mỗi đoạn bộ nhớ trong 8086 đều được quản lý theo cặp Segment:Offset.",
        "CS:IP trỏ tới lệnh tiếp theo chuẩn bị thực thi trong đoạn mã (Code Segment).",
        "SS:SP trỏ tới đỉnh của ngăn xếp trong đoạn ngăn xếp (Stack Segment).",
        "Khi gọi PUSH hoặc POP, CPU tự động dùng SS:SP để cất hoặc lấy dữ liệu."
      ],
      "cppCode": "// Trong kiến trúc 16-bit 8086:\n// CS:IP -> giống Program Counter trỏ dòng code đang chạy\n// SS:SP -> trỏ đỉnh stack (giống con trỏ đỉnh của std::stack)\nuint32_t stack_top(uint16_t SS, uint16_t SP) {\n    return ((uint32_t)SS << 4) + SP;\n}",
      "cppNote": "Stack Segment (SS) + Stack Pointer (SP) = Đỉnh Stack.",
      "examTip": "Nếu hỏi trên CPU 32-bit thì cặp thanh ghi đỉnh stack là SS:ESP (xem Chương 3 Câu 11)."
    },
    {
      "id": "c1-q7",
      "label": "Câu 7",
      "isEnglish": false,
      "question": "Nếu SS = 1020h và SP = 0100h thì địa chỉ vật lý của đỉnh stack là bao nhiêu",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "10300h",
        "1120h",
        "02020h",
        "0F20h"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Áp dụng công thức SS × 10h + SP = 10200h + 0100h = 10300h.",
      "explanation": [
        "Đỉnh stack có địa chỉ logic là SS:SP = 1020h : 0100h.",
        "Đổi sang địa chỉ vật lý 20-bit: nhân Segment (SS) với 16 (tức thêm 1 số 0 ở cuối hệ hexa): 1020h × 10h = 10200h.",
        "Cộng thêm Offset (SP = 0100h): 10200h + 0100h = 10300h."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t SS = 0x1020;\n    uint16_t SP = 0x0100;\n    uint32_t addr = ((uint32_t)SS << 4) + SP; // 0x10200 + 0x0100 = 0x10300\n    std::cout << std::hex << addr << '\\n';     // 10300\n    return 0;\n}",
      "cppNote": "Chỉ cần dịch Segment sang trái 1 chữ số hexa (1020 -> 10200) rồi cộng thẳng với SP (0100).",
      "examTip": "Tránh sai lầm cộng trực tiếp 1020h + 0100h = 1120h (đáp án B là bẫy phổ biến!)."
    },
    {
      "id": "c1-q8",
      "label": "Câu 8",
      "isEnglish": false,
      "question": "Giả sử cổng vào của 8088 có địa chỉ là 7000h, lệnh để đọc dữ liệu từ cổng đó có thể là lệnh nào sau đây:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "MOV DX,7000h và IN DX,AL",
        "IN 7000h, AL",
        "MOV DX,7000h và IN AL,DX",
        "IN AL, 7000h"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "Với địa chỉ cổng 16-bit (> FFh) như 7000h, bắt buộc phải nạp địa chỉ vào DX rồi dùng cú pháp IN AL, DX.",
      "explanation": [
        "Lệnh IN có cú pháp: IN đích, nguồn (đọc từ cổng nguồn vào thanh ghi AL hoặc AX).",
        "Do đó đáp án A sai thứ tự toán hạng (IN DX, AL là sai cú pháp, DX không phải đích nhận dữ liệu).",
        "Nếu địa chỉ cổng chỉ có 8 bit (00h..FFh) thì mới được viết trực tiếp như IN AL, 60h.",
        "Cổng 7000h lớn hơn FFh (16-bit) nên BẮT BUỘC dùng địa chỉ gián tiếp qua DX: MOV DX, 7000h rồi IN AL, DX."
      ],
      "cppCode": "// Minh họa quy tắc đọc cổng I/O trong x86:\nuint8_t in_port_8bit(uint8_t port_imm) { /* IN AL, port_imm (0..255) */ return 0; }\nuint8_t in_port_16bit(uint16_t dx_port) { /* IN AL, DX */ return 0; }\n\nint main() {\n    uint16_t dx = 0x7000;      // MOV DX, 7000h (vì 0x7000 > 0xFF)\n    uint8_t al = in_port_16bit(dx); // IN AL, DX\n    return 0;\n}",
      "cppNote": "Trong Assembly Intel: đích viết TRƯỚC, nguồn viết SAU. Đọc vào AL thì AL đứng trước: IN AL, DX.",
      "examTip": "Cổng <= 255 (FFh) dùng trực tiếp hoặc DX; cổng > 255 (như 7000h) bắt buộc phải chứa trong DX."
    },
    {
      "id": "c1-q9",
      "label": "Câu 9",
      "isEnglish": false,
      "question": "Lệnh nào sau đây dùng để kiểm tra tính bằng 0 của thanh ghi AL?",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "XOR AL, AL",
        "CMP AL,AL",
        "TEST AL,AL",
        "AND AL,0"
      ],
      "optionsVi": [],
      "correctIndex": 2,
      "summary": "TEST AL, AL thực hiện phép AND giữa AL với chính nó để cập nhật cờ ZF (ZF=1 nếu AL=0) mà KHÔNG làm mất giá trị của AL.",
      "explanation": [
        "Mục tiêu là KIỂM TRA xem AL có bằng 0 hay không, tức là phải giữ nguyên giá trị AL sau khi kiểm tra.",
        "XOR AL, AL và AND AL, 0 đều xóa AL thành 0 (làm mất dữ liệu ban đầu của AL!).",
        "CMP AL, AL tính AL - AL nên lúc nào cũng ra 0, không phân biệt được AL ban đầu bằng 0 hay khác 0.",
        "TEST AL, AL thực hiện AL & AL: không ghi đè AL, nếu AL == 0 thì kết quả bằng 0 -> bật ZF = 1; nếu AL != 0 thì kết quả khác 0 -> ZF = 0."
      ],
      "cppCode": "bool test_al_is_zero(uint8_t al) {\n    // TEST AL, AL tương đương:\n    uint8_t temp = al & al; // Giữ nguyên al!\n    bool ZF = (temp == 0);  // Nếu al == 0 thì ZF = 1\n    return ZF;\n}\n// Lưu ý: XOR AL, AL là al ^= al -> al = 0 (lệnh xóa, không phải kiểm tra!)",
      "cppNote": "Trong C++, lệnh if (al == 0) khi biên dịch tối ưu thường sinh ra chính lệnh TEST AL, AL rồi JZ.",
      "examTip": "TEST dùng để kiểm tra (giữ nguyên giá trị); XOR X, X hoặc SUB X, X dùng để xóa về 0."
    },
    {
      "id": "c1-q10",
      "label": "Câu 10",
      "isEnglish": false,
      "question": "Cho biết giá trị của thanh ghi (AX) sau đoạn chương trình sau:",
      "codeAsm": "MOV AX,0F978h\nSHL AH,1\nADC AL,02h",
      "questionVi": "",
      "options": [
        "F27Ah",
        "F27Bh",
        "E97Bh",
        "E27Ah"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "SHL AH, 1 làm AH từ F9h thành F2h và đẩy bit cao nhất (1) vào cờ CF=1; sau đó ADC AL, 02h tính 78h + 02h + CF = 7Bh -> AX = F27Bh.",
      "explanation": [
        "Ban đầu: AX = F978h, tức AH = F9h = 1111 1001b và AL = 78h.",
        "Lệnh 1: SHL AH, 1 dịch trái AH đi 1 bit. Bit cao nhất (bit 7 = 1) bị đẩy ra ngoài đi vào cờ CF -> CF = 1. 7 bit còn lại dịch trái và chèn 0 vào cuối -> AH = 1111 0010b = F2h.",
        "Lệnh 2: ADC AL, 02h (Add with Carry) tính: AL = AL + 02h + CF = 78h + 02h + 1 = 7Bh.",
        "Ghép lại AX = (AH, AL) = F27Bh."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t ah = 0xF9; // 1111 1001\n    uint8_t al = 0x78;\n\n    // SHL AH, 1\n    uint8_t cf = (ah >> 7) & 1; // bit đẩy ra ngoài = 1\n    ah = (uint8_t)(ah << 1);    // 1111 0010 = 0xF2\n\n    // ADC AL, 02h\n    al = (uint8_t)(al + 0x02 + cf); // 0x78 + 0x02 + 1 = 0x7B\n\n    uint16_t ax = ((uint16_t)ah << 8) | al; // 0xF27B\n    std::cout << std::hex << ax << '\\n';\n    return 0;\n}",
      "cppNote": "ADC khác ADD ở chỗ nó cộng thêm cả biến cờ CF (0 hoặc 1). Dịch trái SHL luôn đẩy bit cao nhất vào CF.",
      "examTip": "Gặp ADC ngay sau SHL/SHR/ADD/SUB thì 99% là đề kiểm tra xem bạn có nhớ lấy giá trị CF từ lệnh trước hay không."
    },
    {
      "id": "c1-q11",
      "label": "Câu 11",
      "isEnglish": false,
      "question": "Chọn lệnh nhảy phù hợp để nhảy đến đoạn xử lý BX khác AX sau lệnh XOR AX,BX:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "JNZ",
        "JZ",
        "JC",
        "JNC"
      ],
      "optionsVi": [],
      "correctIndex": 0,
      "summary": "Nếu BX khác AX thì AX XOR BX cho kết quả khác 0 (ZF = 0), do đó ta dùng JNZ (Jump if Not Zero).",
      "explanation": [
        "Tính chất phép XOR: hai số giống hệt nhau XOR với nhau sẽ ra 0 (ví dụ 5 ^ 5 = 0).",
        "Ngược lại, nếu BX khác AX thì ít nhất 1 bit khác nhau -> kết quả của XOR AX, BX sẽ khác 0 -> cờ Zero ZF = 0.",
        "Lệnh JNZ (Jump if Not Zero, tương đương JNE) sẽ nhảy khi ZF = 0 (tức kết quả khác 0, suy ra BX != AX).",
        "Lưu ý: XOR làm thay đổi cờ ZF và luôn xóa CF = 0 nên JC/JNC không dùng để kiểm tra khác nhau."
      ],
      "cppCode": "// Tương đương trong C++:\nuint16_t ax = 0x1234, bx = 0x1235;\nuint16_t res = ax ^ bx; // XOR AX, BX\nbool ZF = (res == 0);\nif (!ZF) {              // JNZ (Jump if Not Zero)\n    // Xử lý khi BX != AX\n}",
      "cppNote": "Toán tử ^ trong C++ chính là XOR. Hai biến bằng nhau khi (a ^ b) == 0, khác nhau khi (a ^ b) != 0.",
      "examTip": "JZ / JE nhảy khi ZF = 1 (bằng 0 / bằng nhau); JNZ / JNE nhảy khi ZF = 0 (khác 0 / khác nhau)."
    },
    {
      "id": "c1-q12",
      "label": "Câu 12",
      "isEnglish": false,
      "question": "Giá trị các bit của thanh ghi CL sau khi thực hiện lệnh MOV CL, 35 là:",
      "codeAsm": "MOV CL, 35",
      "questionVi": "",
      "options": [
        "00110101",
        "00100101",
        "01000011",
        "Cả 3 đáp án trên đều sai"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Số 35 không có chữ 'h' là hệ thập phân: 35 = 32 + 2 + 1 = 00100011b (23h). Không có phương án A, B, C nào khớp nên chọn D.",
      "explanation": [
        "Trong hợp ngữ x86, số viết trần không có hậu tố h là số THẬP PHÂN (hệ 10).",
        "Đổi 35 (hệ 10) sang nhị phân 8-bit: 35 = 32 + 2 + 1 = 2^5 + 2^1 + 2^0 = 0010 0011b (tức 23h).",
        "Kiểm tra 3 đáp án: A (0011 0101) = 35h = 53; B (0010 0101) = 25h = 37; C (0100 0011) = 43h = 67.",
        "Cả A, B, C đều sai vì đáp án đúng phải là 00100011."
      ],
      "cppCode": "#include <bitset>\n#include <iostream>\n\nint main() {\n    uint8_t cl = 35; // Hệ 10 (decimal), KHÔNG phải 0x35!\n    std::cout << std::bitset<8>(cl) << '\\n'; // In ra: 00100011\n    return 0;\n}",
      "cppNote": "Trong C++, 35 là thập phân còn 0x35 là hexa. Trong Assembly, 35 là thập phân còn 35h mới là hexa.",
      "examTip": "Luôn nhìn thật kỹ xem sau con số có chữ 'h' hay không! Đề thi Vi xử lý rất hay gài bẫy thiếu chữ 'h'."
    },
    {
      "id": "c1-q13",
      "label": "Câu 13",
      "isEnglish": false,
      "question": "Câu lệnh MOV AL, [BX] sử dụng chế độ địa chỉ nào:",
      "codeAsm": "MOV AL, [BX]",
      "questionVi": "",
      "options": [
        "Thanh ghi",
        "Gián tiếp qua thanh ghi",
        "Tương đối cơ sở",
        "Tương đối chỉ số"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Ngoặc vuông [BX] nghĩa là BX giữ địa chỉ của ô nhớ cần đọc — đây là chế độ địa chỉ gián tiếp qua thanh ghi (Register Indirect).",
      "explanation": [
        "MOV AL, BX (không ngoặc): lấy giá trị nằm trong BX -> chế độ Thanh ghi.",
        "MOV AL, [BX] (có ngoặc vuông, không cộng hằng số): BX đóng vai trò con trỏ trỏ tới ô nhớ tại DS:BX -> chế độ Gián tiếp qua thanh ghi.",
        "MOV AL, [BX+2]: cộng thêm hằng số dịch chuyển vào thanh ghi cơ sở -> chế độ Tương đối cơ sở.",
        "MOV AL, [SI+2]: cộng thêm hằng số dịch chuyển vào thanh ghi chỉ số -> chế độ Tương đối chỉ số."
      ],
      "cppCode": "uint8_t memory[65536];\nuint16_t bx = 0x0010;\n\n// MOV AL, [BX] giống hệt dereference con trỏ trong C++:\nuint8_t* ptr = &memory[bx];\nuint8_t al = *ptr; // Gián tiếp qua thanh ghi/con trỏ",
      "cppNote": "Cặp ngoặc vuông [...] trong Assembly chính là toán tử giải tham chiếu *ptr trong C++.",
      "examTip": "Phân biệt nhanh: [BX] = Gián tiếp qua thanh ghi; [BX+disp] = Tương đối cơ sở; [SI+disp] = Tương đối chỉ số."
    },
    {
      "id": "c1-q14",
      "label": "Câu 14",
      "isEnglish": false,
      "question": "Cho BX = 0002, có thể dùng lệnh hay tổ hợp các lệnh nào sau đây để kiểm tra tính chia hết cho 2 của ô nhớ đã được gán vào AX:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "TEST AX,1",
        "TEST AL,1",
        "DIV BX và CMP DX,0",
        "Cả 3 phương án trên"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Số chẵn (chia hết cho 2) có bit cuối bằng 0 nên TEST AX,1 và TEST AL,1 đều kiểm tra được; chia cho BX=2 bằng DIV BX rồi kiểm tra số dư DX=0 cũng đúng.",
      "explanation": [
        "Một số nguyên chia hết cho 2 (số chẵn) khi và chỉ khi bit thấp nhất (bit 0) của nó bằng 0.",
        "TEST AX, 1 thực hiện AX & 1 -> kiểm tra trực tiếp bit 0 của AX (bằng 0 thì ZF=1).",
        "TEST AL, 1 thực hiện AL & 1 -> vì bit 0 của AX nằm trong byte thấp AL nên kiểm tra AL là hoàn toàn tương đương.",
        "DIV BX (với DX = 0 trước đó) thực hiện chia DX:AX cho BX = 2, phần dư lưu vào DX. Nếu CMP DX, 0 cho ZF = 1 thì chia hết cho 2."
      ],
      "cppCode": "bool is_even_1(uint16_t ax) { return (ax & 1) == 0; }         // TEST AX, 1\nbool is_even_2(uint16_t ax) { return ((ax & 0xFF) & 1) == 0; } // TEST AL, 1\nbool is_even_3(uint16_t ax, uint16_t bx = 2) {\n    uint16_t dx = ax % bx; // DIV BX lấy dư vào DX\n    return dx == 0;        // CMP DX, 0\n}",
      "cppNote": "Trong lập trình C++, kiểm tra (x & 1) == 0 nhanh hơn nhiều so với (x % 2) == 0, nhưng cả hai đều đúng về mặt logic.",
      "examTip": "Khi thấy cả phép kiểm tra bit (TEST ... , 1) lẫn phép chia lấy dư (DIV 2) đều hợp lệ -> chọn Cả 3 phương án."
    },
    {
      "id": "c1-q15",
      "label": "Câu 15",
      "isEnglish": false,
      "question": "Cho BX = 0004 và các byte trong bộ nhớ như bên dưới. Lệnh MOV AX, [BX+2] cho AX bằng bao nhiêu?",
      "codeAsm": "DS:0000 = 00h\nDS:0001 = 5Ah\nDS:0002 = 47h\nDS:0003 = C1h\nDS:0004 = 50h\nDS:0005 = 1Ah\nDS:0006 = B8h\nDS:0007 = 90h\n\nMOV AX, [BX+2]",
      "questionVi": "",
      "options": [
        "1AB8h",
        "B81Ah",
        "B890h",
        "90B8h"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Địa chỉ cần đọc là DS:(0004+2) = DS:0006. Vì x86 lưu Little-Endian, byte thấp AL = [0006] = B8h và byte cao AH = [0007] = 90h -> AX = 90B8h.",
      "explanation": [
        "Tính offset hiệu dụng: BX + 2 = 0004h + 2 = 0006h.",
        "Thanh ghi đích là AX (16-bit = 2 byte), nên CPU đọc 2 byte liên tiếp bắt đầu từ DS:0006h và DS:0007h.",
        "Theo chuẩn Little-Endian của Intel x86: byte ở địa chỉ nhỏ hơn (DS:0006 = B8h) đi vào byte thấp AL; byte ở địa chỉ lớn hơn (DS:0007 = 90h) đi vào byte cao AH.",
        "Vậy AH = 90h, AL = B8h -> AX = 90B8h."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint8_t ds_mem[8] = {0x00, 0x5A, 0x47, 0xC1, 0x50, 0x1A, 0xB8, 0x90};\n    uint16_t bx = 0x0004;\n\n    // Đọc 2 byte (Little-Endian) tại vị trí bx + 2 = 6:\n    uint8_t al = ds_mem[bx + 2];     // ds_mem[6] = 0xB8\n    uint8_t ah = ds_mem[bx + 2 + 1]; // ds_mem[7] = 0x90\n    uint16_t ax = ((uint16_t)ah << 8) | al;\n\n    std::cout << std::hex << ax << '\\n'; // In ra: 90b8\n    return 0;\n}",
      "cppNote": "Luôn nhớ Little-Endian: 'Nhỏ trước (AL), Lớn sau (AH)'. Đừng đọc xuôi thành B890h!",
      "examTip": "Đây là câu hỏi kinh điển kiểm tra quy tắc Little-Endian: đọc 16-bit luôn lật ngược thứ tự 2 byte khi ghép vào thanh ghi."
    },
    {
      "id": "c1-q16",
      "label": "Câu 16",
      "isEnglish": false,
      "question": "Cho biết số lần thay đổi giá trị của thanh ghi CL trong đoạn lệnh sau (biết CX = 0100h):",
      "codeAsm": "LAP:    MOV  CL, 2\n        LOOP LAP",
      "questionVi": "",
      "options": [
        "259",
        "258",
        "260",
        "Vô cùng"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Nhãn LAP đặt ngay tại dòng MOV CL, 2 nên mỗi vòng lặp CL lại bị gán về 2, CX luôn là 0101h sau lệnh LOOP và lặp vô tận.",
      "explanation": [
        "Ban đầu CX = 0100h (CH = 01h, CL = 00h).",
        "Lần 1: Chạy MOV CL, 2 -> CL đổi thành 02h (lúc này CX = 0102h).",
        "Lệnh LOOP LAP giảm CX đi 1 -> CX = 0101h (CL = 01h). Vì CX != 0 nên nhảy lại về nhãn LAP.",
        "Tại nhãn LAP, dòng MOV CL, 2 lại chạy lần nữa, đặt lại CL = 02h (CX lại quay về 0102h)!",
        "Chu trình 0102h -> 0101h -> 0102h lặp lại mãi mãi -> số lần CL thay đổi là VÔ CÙNG."
      ],
      "cppCode": "// Bẫy vòng lặp vô tận do sửa biến đếm bên trong thân vòng lặp:\nuint16_t cx = 0x0100;\nwhile (true) {\n    // Nhãn LAP nằm ngay đây!\n    cx = (cx & 0xFF00) | 2; // MOV CL, 2 -> CX thành 0x0102\n    cx--;                   // LOOP LAP  -> CX thành 0x0101 (khác 0!)\n    if (cx == 0) break;     // Không bao giờ xảy ra!\n}",
      "cppNote": "CL là 8 bit thấp của CX. Sửa CL bên trong vòng lặp LOOP chẳng khác nào reset biến đếm i bên trong vòng for.",
      "examTip": "Nhìn thật kỹ vị trí nhãn LAP! Nếu LAP đặt TRƯỚC MOV CL, 2 thì lặp vô hạn; nếu LAP đặt SAU MOV CL, 4 (như Chương 2 Câu 6) thì lặp hữu hạn."
    },
    {
      "id": "c1-q17",
      "label": "Câu 17",
      "isEnglish": false,
      "question": "Cho biết giá trị thanh ghi AX sau khi thực hiện đoạn chương trình:",
      "codeAsm": "        MOV CX, 2\n        MOV AX, 255\nDICH:   SAL AX, CL\n        LOOP DICH",
      "questionVi": "",
      "options": [
        "252",
        "03F8h",
        "07F0h",
        "Tất cả đều sai"
      ],
      "optionsVi": [],
      "correctIndex": 3,
      "summary": "Lần 1 dịch trái 2 bit: 00FFh << 2 = 03FCh; lệnh LOOP giảm CX xuống 1 làm CL cũng thành 1; lần 2 dịch trái 1 bit: 03FCh << 1 = 07F8h. Không đáp án nào trùng.",
      "explanation": [
        "Khởi tạo: CX = 2 (tức CL = 2), AX = 255 = 00FFh.",
        "Vòng lặp 1 (CX = 2, CL = 2): SAL AX, CL dịch trái 2 bit -> AX = 00FFh << 2 = 03FCh (= 1020).",
        "Lệnh LOOP DICH giảm CX từ 2 xuống 1. Vì CL là byte thấp của CX, nên CL BỊ GIẢM THEO THÀNH 1!",
        "Vòng lặp 2 (CX = 1, CL = 1): SAL AX, CL lúc này chỉ dịch trái 1 bit -> AX = 03FCh << 1 = 07F8h (= 2040).",
        "Lệnh LOOP DICH giảm CX xuống 0 và thoát vòng lặp. Kết quả cuối là AX = 07F8h, khác cả A, B, C -> Tất cả đều sai."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t cx = 2;\n    int16_t ax = 255; // 0x00FF\n\n    do {\n        uint8_t cl = cx & 0xFF; // Lưu ý: CL thay đổi theo CX!\n        ax = ax << cl;          // SAL AX, CL\n        cx--;                   // LOOP DICH\n    } while (cx != 0);\n\n    std::cout << std::hex << ax << '\\n'; // In ra: 7f8 (07F8h)\n    return 0;\n}",
      "cppNote": "Trong C++, nếu viết `for(int cx=2; cx>0; cx--) ax <<= cx;`, lần đầu dịch 2, lần sau dịch 1 -> giống hệt bẫy CL trong bài!",
      "examTip": "Nhớ rằng CX và CL dùng chung phần cứng: LOOP giảm CX nghĩa là CL cũng thay đổi."
    },
    {
      "id": "c1-q18",
      "label": "Câu 18",
      "isEnglish": false,
      "question": "Cho DS = 1A2Dh, SI = 110Ch, SS = 4123h, BP = 1002h. Địa chỉ logic của ô nhớ [BP][SI]+30 là:",
      "codeAsm": "",
      "questionVi": "",
      "options": [
        "1A2Dh : 210Eh",
        "4123h : 212Ch",
        "1A2Dh : 212Ch",
        "4123h : 213Eh"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Có BP nên chọn đoạn SS = 4123h; số 30 không có 'h' là hệ thập phân = 1Eh. Offset = 1002h + 110Ch + 1Eh = 212Ch -> 4123h : 212Ch.",
      "explanation": [
        "Bước 1 — Chọn thanh ghi đoạn (Segment): Biểu thức có thanh ghi BP ([BP][SI]+30), theo quy tắc mặc định phải dùng SS = 4123h (loại A và C).",
        "Bước 2 — Chú ý hệ đếm: Số 30 viết không có chữ 'h' phía sau nên là số thập phân: 30 (hệ 10) = 16 + 14 = 1Eh.",
        "Bước 3 — Tính Offset: BP + SI + 1Eh = 1002h + 110Ch + 001Eh = 212Ch.",
        "Ghép địa chỉ logic Segment:Offset = 4123h : 212Ch. (Đáp án D 213Eh là bẫy nếu bạn cộng nhầm 30h thay vì 1Eh)."
      ],
      "cppCode": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    uint16_t SS = 0x4123, BP = 0x1002, SI = 0x110C;\n    uint16_t disp = 30; // Thập phân 30 == 0x1E!\n    uint16_t offset = BP + SI + disp; // 0x1002 + 0x110C + 0x001E = 0x212C\n    std::cout << std::hex << SS << \":\" << offset << '\\n'; // 4123:212c\n    return 0;\n}",
      "cppNote": "Câu này kết hợp 2 cái bẫy: bẫy chọn đoạn SS (vì có BP) và bẫy số thập phân 30 (không có 'h').",
      "examTip": "Cứ thấy BP -> SS; thấy số không có 'h' -> đổi ngay sang hexa trước khi cộng!"
    },
    {
      "id": "c1-q19",
      "label": "Câu 19",
      "isEnglish": false,
      "question": "Câu lệnh MOV DL,[BX+2], sử dụng chế độ địa chỉ nào:",
      "codeAsm": "MOV DL, [BX+2]",
      "questionVi": "",
      "options": [
        "Gián tiếp qua thanh ghi",
        "Tương đối cơ sở",
        "Tương đối chỉ số cơ sở",
        "Tức thì"
      ],
      "optionsVi": [],
      "correctIndex": 1,
      "summary": "Thanh ghi cơ sở BX cộng thêm độ dịch chuyển hằng số (+2) là chế độ địa chỉ Tương đối cơ sở (Based Relative).",
      "explanation": [
        "BX và BP được gọi là các thanh ghi Cơ sở (Base). SI và DI là các thanh ghi Chỉ số (Index).",
        "[BX] đứng một mình: Gián tiếp qua thanh ghi.",
        "[BX + 2] (cơ sở + độ dời): Tương đối cơ sở.",
        "[BX + SI + 2] (cơ sở + chỉ số + độ dời): Tương đối chỉ số cơ sở.",
        "MOV DL, 2 (không có ngoặc): Tức thì (Immediate)."
      ],
      "cppCode": "// Đối chiếu tên chế độ địa chỉ với C++:\nuint8_t* bx = new uint8_t[10];\nuint8_t dl1 = 2;          // Tức thì (Immediate): MOV DL, 2\nuint8_t dl2 = *bx;        // Gián tiếp thanh ghi: MOV DL, [BX]\nuint8_t dl3 = *(bx + 2);  // Tương đối cơ sở:     MOV DL, [BX + 2]\nuint8_t dl4 = bx[si + 2]; // Tương đối chỉ số cơ sở: MOV DL, [BX + SI + 2]",
      "cppNote": "Nhớ tên: Base = BX/BP (Cơ sở), Index = SI/DI (Chỉ số), cộng thêm hằng số thì thêm chữ 'Tương đối'.",
      "examTip": "Học thuộc bảng 4 tên chế độ địa chỉ có ngoặc vuông để không mất điểm câu lý thuyết."
    }
  ]
});
