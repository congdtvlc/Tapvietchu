/* =====================================================================
   THƯ VIỆN DỮ LIỆU – Tập Viết
   File này chỉ chứa dữ liệu, có thể sửa bằng bất kỳ trình soạn thảo nào
   (Notepad, VS Code, hoặc nút ✏️ "Edit" ngay trên GitHub).

   Quy tắc chung:
   • Chữ nằm trong dấu `...` (dấu huyền ngược, phím bên trái số 1).
   • Mỗi mục kết thúc bằng dấu phẩy.  Không xoá dấu ngoặc [ ] { }.
   • Sửa xong, mở app và bấm Ctrl+F5 để thấy thay đổi.
     Nếu app đã cài (PWA): đổi VERSION trong sw.js để máy khác nhận bản mới.
   ===================================================================== */

/* ---------- 1. CHỮ CÁI ---------- */
const LETTERS = ['a','ă','â','b','c','d','đ','e','ê','g','h','i','k','l','m','n','o','ô','ơ','p','q','r','s','t','u','ư','v','x','y'];
const VOWELS = ['a','ă','â','e','ê','i','o','ô','ơ','u','ư','y'];
const LETTER_GROUPS = [
  {name:'Nét móc', items:['i','t','u','ư','p','n','m']},
  {name:'Nét cong', items:['c','o','ô','ơ','a','ă','â','d','đ','q','x']},
  {name:'Nét khuyết', items:['e','ê','b','h','k','l','g','y']},
  {name:'Còn lại', items:['r','s','v']},
];
/* ---------- 2. VẦN ----------
   Mỗi nhóm: { name: 'Tên nhóm', data: `...` }
   Mỗi dòng trong data:   vần: tiếng, tiếng, tiếng | từ, từ, từ
   Ví dụ:                 an: bàn, lan, ngan | cái bàn, hoa lan
   Thêm vần: thêm một dòng.  Thêm nhóm: chép cả khối { name..., data:`...` }, */
const RHYME_GROUPS = [
 {name:'Âm ghép', data:`ch: chó, chè, chợ | con chó, đi chợ
nh: nhà, nho, nhím | ngôi nhà, quả nho
th: thỏ, thư, thơ | con thỏ, lá thư
ph: phố, phở, pha | phố cổ, bát phở
kh: khế, khỉ, kho | quả khế, con khỉ
gh: ghế, ghi, ghẹ | cái ghế, con ghẹ
ngh: nghé, nghỉ, nghe | con nghé, nghỉ ngơi
tr: tre, trà, trê | cây tre, cá trê
gi: giỏ, giá, giò | cái giỏ, giá đỗ
qu: quả, quê, quạ | quả na, con quạ
ng: ngô, ngựa, ngủ | bắp ngô, con ngựa`},
 {name:'Vần ai, oi, ao…', data:`ai: tai, gái, chai | con nai, quả vải
oi: còi, voi, nói | con voi, cái còi
ôi: tôi, đôi, gối | cái gối, thổi còi
ơi: bơi, chơi, mời | đi bơi, đồ chơi
ui: núi, túi, vui | ngọn núi, cái túi
ưi: gửi, ngửi, cửi | gửi thư, ngửi hoa
ay: tay, máy, bay | bàn tay, máy bay
ây: mây, cây, dây | đám mây, cây cối
ao: sao, cáo, bão | ngôi sao, con cáo
eo: mèo, kéo, kẹo | con mèo, cái kéo
au: rau, cau, cháu | rau cải, quả cau
âu: cầu, trâu, sâu | con trâu, cây cầu
iu: rìu, địu, níu | cái rìu, líu lo
êu: kêu, phễu, sếu | cái phễu, con sếu
ưu: cừu, lựu, bưu | con cừu, quả lựu`},
 {name:'Vần am, an…', data:`am: cam, tám, lam | quả cam, số tám
ăm: tằm, chăm, năm | con tằm, chăm chỉ
âm: nấm, sâm, tấm | cây nấm, tấm thảm
om: đóm, chòm, khóm | đom đóm, chòm râu
ôm: tôm, cốm, hôm | con tôm, hạt cốm
ơm: cơm, rơm, thơm | bát cơm, đống rơm
em: em, tem, kem | que kem, con tem
êm: đêm, nệm, mềm | ban đêm, cái nệm
im: chim, kim, tím | con chim, màu tím
um: chùm, tùm, mũm | chùm nho, um tùm
an: bàn, lan, ngan | cái bàn, hoa lan
ăn: khăn, chăn, ngắn | khăn mặt, cái chăn
ân: cân, sân, chân | cái cân, sân chơi
on: con, non, ngon | con ong, núi non
ôn: chồn, thôn, bốn | con chồn, số bốn
ơn: lợn, sơn, đơn | con lợn, cảm ơn
en: sen, đèn, khen | hoa sen, đèn pin
ên: nến, tên, sên | ngọn nến, con sên
in: pin, xin, chín | đèn pin, số chín
un: giun, bún, phun | con giun, bún chả`},
 {name:'Vần ang, anh…', data:`ang: bàng, càng, trang | cây bàng, trang sách
ăng: trăng, măng, răng | ánh trăng, cái răng
âng: tầng, nâng, vâng | nhà tầng, vâng lời
ong: ong, bóng, võng | con ong, quả bóng
ông: sông, công, trống | dòng sông, cái trống
ung: thùng, cung, sung | quả sung, cái thùng
ưng: gừng, trứng, lưng | củ gừng, quả trứng
anh: chanh, xanh, tranh | quả chanh, màu xanh
ênh: kênh, bênh, lênh | con kênh, bập bênh
inh: kính, xinh, bình | cái kính, bình hoa`},
 {name:'Vần ap, at, ac…', data:`ap: tháp, đạp, sạp | xe đạp, ngọn tháp
ăp: cặp, bắp, sắp | cái cặp, bắp ngô
âp: tập, nấp, mập | học tập, ẩn nấp
op: cọp, họp, chóp | con cọp, cuộc họp
ôp: hộp, gộp, lốp | cái hộp, lốp xe
ơp: lớp, chớp, đớp | lớp học, tia chớp
ep: dép, kẹp, đẹp | đôi dép, cái kẹp
êp: bếp, xếp, nếp | nhà bếp, gạo nếp
ip: kịp, nhịp, bíp | đuổi kịp, nhịp nhàng
up: búp, chụp, núp | búp bê, chụp ảnh
at: hát, cát, mát | bãi cát, ca hát
ăt: mắt, bắt, cắt | đôi mắt, cắt tóc
ât: đất, mật, vật | mặt đất, con vật
ot: hót, ngọt, rót | chim hót, ngọt ngào
ôt: rốt, cột, một | cà rốt, số một
ơt: ớt, vợt, thớt | quả ớt, cái vợt
et: vẹt, két, tét | con vẹt, bánh tét
êt: tết, dệt, rết | ngày Tết, dệt vải
it: vịt, mít, thịt | con vịt, quả mít
ut: bút, phút, sút | cái bút, bút chì
ưt: mứt, đứt, nứt | mứt Tết, đứt dây
ac: bác, nhạc, hạc | bác sĩ, âm nhạc
ăc: mắc, sắc, lắc | mắc áo, màu sắc
âc: gấc, bậc, nhấc | quả gấc, bậc thang
oc: sóc, cóc, học | con sóc, đi học
ôc: ốc, cốc, gốc | con ốc, cái cốc
uc: cúc, xúc, trúc | hoa cúc, cây trúc
ưc: mực, sức, nực | con mực, sức khỏe
ach: sách, vách, khách | quyển sách, nhà khách
êch: ếch, chếch, lệch | con ếch, chênh chếch
ich: lịch, xích, thích | tờ lịch, chích chòe`},
 {name:'Vần ia, iê, uô, ươ', data:`ia: mía, bìa, chia | cây mía, tờ bìa
ua: cua, rùa, mua | con cua, con rùa
ưa: dưa, cưa, mưa | quả dưa, trời mưa
iêm: diêm, liềm, kiếm | que diêm, cái liềm
yêm: yếm | cái yếm
iên: tiên, biển, điện | bờ biển, cô tiên
yên: yên, yến | yên xe, chim yến
iêt: viết, biết, tiết | tập viết, chữ viết
iêu: diều, chiếu, tiêu | cánh diều, cái chiếu
yêu: yêu | yêu thương, đáng yêu
uôi: chuối, muối, suối | quả chuối, dòng suối
uôm: buồm, nhuộm, muỗm | cánh buồm, quả muỗm
uôn: chuồn, khuôn, muốn | chuồn chuồn, khuôn mặt
uông: chuông, xuồng, muống | cái chuông, rau muống
uôt: chuột, suốt, tuốt | con chuột, sáng suốt
uôc: đuốc, thuốc, cuốc | ngọn đuốc, cái cuốc
ươi: bưởi, lưới, tươi | quả bưởi, cái lưới
ươu: hươu, bướu, khướu | con hươu, con khướu
ươm: bướm, gươm, cườm | con bướm, thanh gươm
ươn: vườn, lươn, sườn | khu vườn, con lươn
ương: giường, đường, gương | cái giường, tấm gương
ươt: lướt, mượt, trượt | lướt sóng, cầu trượt
ươc: nước, thước, bước | giọt nước, cái thước`},
 {name:'Vần oa, uy, uyên…', data:`oa: hoa, loa, khoa | bông hoa, cái loa
oe: xòe, khỏe, chòe | khỏe mạnh, chích chòe
uê: huệ, quê, thuê | hoa huệ, quê hương
uy: thủy, lũy, huy | tàu thủy, huy hiệu
oai: khoai, ngoài, thoại | củ khoai, điện thoại
oay: xoáy, xoay, ngoáy | gió xoáy, loay hoay
oan: ngoan, khoan, toán | bé ngoan, học toán
oăn: xoăn, ngoằn | tóc xoăn, ngoằn ngoèo
oang: hoàng, khoang, choàng | áo choàng, hoàng hôn
oăng: hoẵng, loằng | con hoẵng, loằng ngoằng
oanh: doanh, khoanh, loanh | khoanh tay, loanh quanh
oach: hoạch, xoạch | kế hoạch, thu hoạch
oat: hoạt, thoát, loạt | hoạt hình, sinh hoạt
oăt: choắt, ngoặt | loắt choắt, chỗ ngoặt
uân: tuần, xuân, huân | mùa xuân, tuần lễ
uât: thuật, khuất, xuất | nghệ thuật, võ thuật
uyên: thuyền, chuyện, khuyên | con thuyền, kể chuyện
uyêt: tuyết, khuyết, duyệt | bông tuyết, trăng khuyết
uynh: huynh | phụ huynh, huynh đệ
uych: huỵch | ngã huỵch, huỳnh huỵch`},
];


/* ---------- 3. CÂU · THƠ ----------
   Mỗi bài: { loai: '...', chude: '...', ten: '...', text: `dòng 1
dòng 2` },
   • loai  : Ca dao | Đồng dao | Tục ngữ | Câu ngắn cho bé  (có thể đặt loại mới)
   • chude : chủ đề bất kỳ – app tự gom các chủ đề để chọn
   • text  : mỗi dòng là một dòng luyện viết
   Lưu ý: chỉ nên đưa vào văn học dân gian hoặc câu tự viết (tránh bài thơ có tác giả còn bản quyền). */
const SAMPLES = [
  /* ===== CA DAO ===== */
  {loai:'Ca dao', chude:'Gia đình', ten:'Công cha như núi Thái Sơn', text:`Công cha như núi Thái Sơn
Nghĩa mẹ như nước trong nguồn chảy ra
Một lòng thờ mẹ kính cha
Cho tròn chữ hiếu mới là đạo con`},
  {loai:'Ca dao', chude:'Gia đình', ten:'Anh em như thể tay chân', text:`Anh em như thể tay chân
Rách lành đùm bọc dở hay đỡ đần`},
  {loai:'Ca dao', chude:'Gia đình', ten:'Ơn cha nặng lắm ai ơi', text:`Ơn cha nặng lắm ai ơi
Nghĩa mẹ bằng trời chín tháng cưu mang`},
  {loai:'Ca dao', chude:'Gia đình', ten:'Gió mùa thu mẹ ru con ngủ', text:`Gió mùa thu mẹ ru con ngủ
Năm canh chầy thức đủ vừa năm`},
  {loai:'Ca dao', chude:'Quê hương', ten:'Bầu ơi thương lấy bí cùng', text:`Bầu ơi thương lấy bí cùng
Tuy rằng khác giống nhưng chung một giàn`},
  {loai:'Ca dao', chude:'Quê hương', ten:'Nhiễu điều phủ lấy giá gương', text:`Nhiễu điều phủ lấy giá gương
Người trong một nước phải thương nhau cùng`},
  {loai:'Ca dao', chude:'Quê hương', ten:'Con người có tổ có tông', text:`Con người có tổ có tông
Như cây có cội như sông có nguồn`},
  {loai:'Ca dao', chude:'Bài học', ten:'Một cây làm chẳng nên non', text:`Một cây làm chẳng nên non
Ba cây chụm lại nên hòn núi cao`},
  {loai:'Ca dao', chude:'Bài học', ten:'Ai ơi bưng bát cơm đầy', text:`Ai ơi bưng bát cơm đầy
Dẻo thơm một hạt đắng cay muôn phần`},
  {loai:'Ca dao', chude:'Thiên nhiên', ten:'Trong đầm gì đẹp bằng sen', text:`Trong đầm gì đẹp bằng sen
Lá xanh bông trắng lại chen nhị vàng
Nhị vàng bông trắng lá xanh
Gần bùn mà chẳng hôi tanh mùi bùn`},
  {loai:'Ca dao', chude:'Thiên nhiên', ten:'Đường vô xứ Nghệ quanh quanh', text:`Đường vô xứ Nghệ quanh quanh
Non xanh nước biếc như tranh họa đồ`},
  {loai:'Ca dao', chude:'Con vật', ten:'Con mèo mà trèo cây cau', text:`Con mèo mà trèo cây cau
Hỏi thăm chú chuột đi đâu vắng nhà
Chú chuột đi chợ đằng xa
Mua mắm mua muối giỗ cha con mèo`},

  /* ===== ĐỒNG DAO ===== */
  {loai:'Đồng dao', chude:'Con vật', ten:'Con cò bé bé', text:`Con cò bé bé
Nó đậu cành tre
Đi không hỏi mẹ
Biết đi đường nào`},
  {loai:'Đồng dao', chude:'Con vật', ten:'Con vỏi con voi', text:`Con vỏi con voi
Cái vòi đi trước
Hai chân trước đi trước
Hai chân sau đi sau
Còn cái đuôi đi sau rốt`},
  {loai:'Đồng dao', chude:'Con vật', ten:'Con công hay múa', text:`Con công hay múa
Nó múa làm sao
Nó rụt cổ vào
Nó xòe cánh ra`},
  {loai:'Đồng dao', chude:'Con vật', ten:'Rềnh rềnh ràng ràng', text:`Rềnh rềnh ràng ràng
Ngựa ông đã về
Cắt cỏ bồ đề
Cho ngựa ông ăn`},
  {loai:'Đồng dao', chude:'Đi chơi', ten:'Dung dăng dung dẻ', text:`Dung dăng dung dẻ
Dắt trẻ đi chơi
Đến ngõ nhà trời
Lạy cậu lạy mợ
Cho cháu về quê
Cho dê đi học
Cho cóc ở nhà
Cho gà bới bếp`},
  {loai:'Đồng dao', chude:'Trò chơi', ten:'Kéo cưa lừa xẻ', text:`Kéo cưa lừa xẻ
Ông thợ nào khỏe
Về ăn cơm vua
Ông thợ nào thua
Về bú tí mẹ`},
  {loai:'Đồng dao', chude:'Trò chơi', ten:'Chi chi chành chành', text:`Chi chi chành chành
Cái đanh thổi lửa
Con ngựa chết trương
Ba vương ngũ đế
Chấp chế đi tìm
Ù à ù ập
Ngồi sập xuống đây`},
  {loai:'Đồng dao', chude:'Trò chơi', ten:'Nu na nu nống', text:`Nu na nu nống
Cái cống nằm trong
Cái ong nằm ngoài
Củ khoai chấm mật`},

  /* ===== TỤC NGỮ ===== */
  {loai:'Tục ngữ', chude:'Lòng biết ơn', ten:'Uống nước nhớ nguồn', text:`Uống nước nhớ nguồn
Ăn quả nhớ kẻ trồng cây
Không thầy đố mày làm nên`},
  {loai:'Tục ngữ', chude:'Học tập', ten:'Có công mài sắt', text:`Có công mài sắt có ngày nên kim
Học thầy không tày học bạn
Đi một ngày đàng học một sàng khôn
Tiên học lễ hậu học văn`},
  {loai:'Tục ngữ', chude:'Tình thương', ten:'Lá lành đùm lá rách', text:`Lá lành đùm lá rách
Một con ngựa đau cả tàu bỏ cỏ
Gần mực thì đen gần đèn thì rạng`},
  {loai:'Tục ngữ', chude:'Thời tiết', ten:'Chuồn chuồn bay thấp thì mưa', text:`Chuồn chuồn bay thấp thì mưa
Bay cao thì nắng bay vừa thì râm
Ráng mỡ gà có nhà thì giữ`},

  /* ===== CÂU NGẮN CHO BÉ ===== */
  {loai:'Câu ngắn cho bé', chude:'Ở nhà', ten:'Bé giúp mẹ', text:`Bé quét nhà
Bé tưới cây
Bé gấp quần áo
Bé giúp mẹ nhặt rau`},
  {loai:'Câu ngắn cho bé', chude:'Ở nhà', ten:'Nhà của bé', text:`Nhà bé có cửa sổ
Nhà bé có mái ngói
Nhà bé có vườn rau
Bé yêu ngôi nhà nhỏ`},
  {loai:'Câu ngắn cho bé', chude:'Gia đình', ten:'Cả nhà thương nhau', text:`Bố đi làm
Mẹ nấu cơm
Bà kể chuyện
Bé yêu cả nhà`},
  {loai:'Câu ngắn cho bé', chude:'Đi học', ten:'Bé đi học', text:`Bé đi học
Cô giáo hiền
Bạn bè vui
Bé chăm ngoan`},
  {loai:'Câu ngắn cho bé', chude:'Đi học', ten:'Đồ dùng học tập', text:`Bé có cái cặp
Bé có quyển vở
Bé có bút chì
Bé có thước kẻ`},
  {loai:'Câu ngắn cho bé', chude:'Đi chơi', ten:'Đi công viên', text:`Bé đi công viên
Bé chơi cầu trượt
Bé ngắm hồ nước
Bé về nhà vui`},
  {loai:'Câu ngắn cho bé', chude:'Đi chơi', ten:'Về quê', text:`Bé về quê
Đồng lúa xanh
Con trâu gặm cỏ
Bà ra đón bé`},
  {loai:'Câu ngắn cho bé', chude:'Sở thích', ten:'Bé thích', text:`Bé thích vẽ tranh
Bé thích hát ca
Bé thích đọc sách
Bé thích đá bóng`},
  {loai:'Câu ngắn cho bé', chude:'Thiên nhiên', ten:'Trời xanh mây trắng', text:`Trời xanh mây trắng
Nắng vàng ấm áp
Cây xanh lá mát
Hoa nở thơm lừng`},
  {loai:'Câu ngắn cho bé', chude:'Thời tiết', ten:'Nắng và mưa', text:`Trời nắng bé đội mũ
Trời mưa bé mặc áo mưa
Trời lạnh bé mặc áo ấm
Trời mát bé ra sân chơi`},
  {loai:'Câu ngắn cho bé', chude:'Đồ chơi', ten:'Đồ chơi của bé', text:`Búp bê xinh xắn
Ô tô chạy nhanh
Quả bóng tròn lăn
Gấu bông ngộ nghĩnh`},
  {loai:'Câu ngắn cho bé', chude:'Âm thanh', ten:'Tiếng kêu quanh bé', text:`Gà gáy ò ó o
Mèo kêu meo meo
Chó sủa gâu gâu
Mưa rơi lộp độp`},
  {loai:'Câu ngắn cho bé', chude:'Hình ảnh', ten:'Màu sắc', text:`Quả cam màu cam
Lá cây màu xanh
Ông mặt trời đỏ
Mây trắng bồng bềnh`},
  {loai:'Câu ngắn cho bé', chude:'Hình ảnh', ten:'Hình dạng', text:`Mặt trăng hình tròn
Viên gạch hình chữ nhật
Cái bánh hình tam giác
Ô cửa hình vuông`},
  {loai:'Câu ngắn cho bé', chude:'Con vật', ten:'Con vật nuôi', text:`Con mèo bắt chuột
Con chó giữ nhà
Con gà gáy sáng
Con trâu cày ruộng`},
  {loai:'Câu ngắn cho bé', chude:'Con vật', ten:'Con vật trong rừng', text:`Con voi to lớn
Con khỉ leo cây
Con thỏ ăn cà rốt
Con hươu cổ dài`},
  {loai:'Câu ngắn cho bé', chude:'Đồ vật', ten:'Đồ vật trong nhà', text:`Cái bàn để học
Cái ghế để ngồi
Cái bút để viết
Cái cốc để uống`},
  {loai:'Câu ngắn cho bé', chude:'Ăn uống', ten:'Bữa ăn của bé', text:`Bé ăn cơm
Bé uống sữa
Bé ăn rau
Bé ăn hoa quả`},
];

/* ---------- 4. ĐIỂM ĐẶT BÚT ----------
   Vị trí chấm đỏ đánh dấu chỗ bắt đầu viết của mỗi chữ.
   chữ: [x, y]
   • x : vị trí ngang trong chữ, 0 = mép trái, 1 = mép phải
   • y : độ cao tính bằng li, từ dòng kẻ chân chữ (ĐK1 = 0, ĐK2 = 1, ĐK3 = 2, ĐK4 = 3, ĐK5 = 4…)
   Chỉ cần gần đúng: app tự đặt chấm vào điểm gần nhất trên nét chữ.
   Chữ có dấu (á, ă, ơ…) dùng chung điểm với chữ gốc.  Có thể thêm chữ hoa, ví dụ  A:[0.5, 5],  */
const START_POINTS = {
  a:[0.62,1.8], b:[0,1], c:[0.85,1.7], d:[0.35,2], 'đ':[0.35,2], e:[0.05,0.9],
  g:[0.55,1.8], h:[0,1], i:[0,1], k:[0,1], l:[0,1], m:[0,1.5], n:[0,1.5],
  o:[0.6,1.95], p:[0,1], q:[0.5,1.8], r:[0,0], s:[0,0], t:[0,1], u:[0,1],
  v:[0,1.5], x:[0.2,1.6], y:[0,1],
  0:[0.6,3.8], 1:[0,3], 2:[0,3], 3:[0,3.3], 4:[0.55,4], 5:[0.2,4], 6:[0.8,3.9], 7:[0,4], 8:[0.75,3.6], 9:[0.75,3.5],
};

/* ---------- 5. HƯỚNG ĐI CỦA NÉT (chỉ vẽ trên chữ mẫu) ----------
   Lấy theo hình mẫu viết chữ thường (thư mục nethd).  Đơn vị: li.
   w : bề rộng chữ trong hình mẫu (để co giãn theo phông đang dùng)
   Mỗi ký hiệu:
     ['n', 'số', x, y]                 số thứ tự nét đặt tại (x, y)
     ['l', x1, y1, x2, y2]             mũi tên thẳng từ (x1,y1) tới (x2,y2)
     ['a', cx, cy, r, góc đầu, góc cuối] mũi tên cong quanh tâm (cx,cy), bán kính r;
                                       góc tính bằng độ (0 = phải, 90 = lên); góc cuối > góc đầu = ngược chiều kim đồng hồ
   x tính từ mép trái chữ, y tính từ dòng kẻ chân chữ (ĐK1 = 0, ĐK3 = 2).  */
const STROKES = {
  a:{w:2.66, m:[['n','1',0.87,1.2],['a',0.73,1.06,0.45,70,200],['n','2',1.86,2.3],['l',1.86,1.82,1.86,1.06]]},
  b:{w:2.52, m:[['n','1',-0.3,1.57],['l',-0.3,1.0,0.25,1.75],['a',0.97,4.17,0.4,0,200],['a',1.45,1.75,0.3,120,-120],['l',0.87,0.23,1.77,0.83]]},
  c:{w:1.56, m:[['n','1',0.97,1.27],['a',0.62,1.0,0.45,60,220]]},
  d:{w:2.55, m:[['n','1',0.92,1.24],['a',0.62,1.0,0.45,60,220],['n','2',1.94,4.3],['l',1.79,3.82,1.79,3.0]]},
  'đ':{w:2.58, m:[['n','1',0.92,1.24],['a',0.58,1.0,0.45,60,220],['n','2',1.89,4.3],['l',1.79,3.82,1.79,3.0],['n','3',0.86,3.54],['l',0.72,3.23,1.48,3.23]]},
  e:{w:1.75, m:[['n','1',-0.62,0.74],['l',-0.51,0.23,0.07,0.6],['a',0.79,1.48,0.73,15,170]]},
  g:{w:2.17, m:[['n','1',0.94,1.24],['a',0.66,1.0,0.45,60,220],['n','2',1.93,2.37],['l',1.83,1.82,1.83,1.06],['l',0.8,-2.66,1.08,-2.25]]},
  h:{w:3.03, m:[['n','1',-0.28,1.47],['l',-0.17,1.0,0.32,1.68],['a',1.0,4.3,0.4,0,200],['n','2',0.94,0.69],['l',0.73,0.92,1.28,1.48],['a',1.9,1.6,0.35,120,-30],['l',2.32,0.23,2.88,0.86]]},
  i:{w:1.45, m:[['n','1',-0.32,1.47],['l',-0.18,1.0,0.3,1.68],['n','2',0.92,2.19],['l',0.79,1.82,0.79,1.06],['l',0.86,0.23,1.41,0.86],['n','3',0.17,2.79]]},
  k:{w:3.1, m:[['n','1',-0.21,1.57],['l',-0.21,1.0,0.34,1.61],['a',1.1,4.3,0.4,0,200],['n','2',1.17,2.3],['l',0.76,1.61,1.31,1.99],['a',1.24,0.99,0.4,30,220],['l',2.42,0.23,2.97,0.86]]},
  l:{w:2.07, m:[['n','1',-0.25,1.57],['l',-0.2,1.0,0.28,1.68],['a',1.1,4.3,0.4,0,200],['l',0.97,0.23,1.72,0.58]]},
  m:{w:5.0, m:[['n','1',0.13,1.0],['a',0.48,1.52,0.3,170,-10],['n','2',1.28,0.63],['l',1.14,0.95,1.71,1.52],['a',2.23,2.0,0.35,140,-40],['n','3',2.9,0.7],['l',2.76,0.95,3.33,1.52],['a',3.81,2.0,0.35,140,-40],['l',4.25,0.19,4.86,0.95]]},
  n:{w:3.49, m:[['n','1',0.28,0.99],['a',0.55,1.5,0.3,170,-10],['n','2',1.49,0.58],['l',1.28,0.92,1.88,1.43],['a',2.39,1.8,0.35,140,-40],['l',2.66,0.23,3.26,0.92]]},
  o:{w:1.68, m:[['n','1',0.9,1.2],['a',0.62,1.06,0.45,60,220]]},
  p:{w:2.92, m:[['n','1',-0.32,1.47],['l',-0.18,1.0,0.33,1.68],['n','2',0.69,2.68],['l',0.69,2.3,0.69,1.82],['n','3',0.92,0.72],['l',0.79,1.0,1.27,1.48],['a',2.1,1.8,0.35,140,-40],['l',2.1,0.23,2.86,0.92]]},
  q:{w:1.59, m:[['n','1',0.92,1.24],['a',0.62,1.0,0.45,60,220],['n','2',1.89,2.37],['l',1.79,1.82,1.79,1.06]]},
  r:{w:2.76, m:[['n','1',-0.08,0.99],['l',0.03,0.23,0.3,1.13],['a',0.3,2.17,0.3,60,250],['a',1.68,1.82,0.35,140,-40],['l',2.03,0.23,2.59,0.92]]},
  s:{w:2.04, m:[['n','1',-0.17,0.99],['l',0,0.14,0.42,1.13],['a',0.7,2.6,0.3,160,20],['a',1.27,0.85,0.45,40,-60]]},
  t:{w:1.6, m:[['n','1',-0.32,1.51],['l',-0.19,1.09,0.26,1.9],['n','2',0.96,3.36],['l',0.73,3.08,0.73,2.24],['n','3',-0.13,2.46],['l',0.09,2.18,0.83,2.18],['l',0.9,0.26,1.35,1.09]]},
  u:{w:3.17, m:[['n','1',-0.29,1.51],['l',-0.17,1.09,0.28,1.9],['n','2',1.03,2.24],['l',0.86,1.99,0.86,1.15],['l',1.12,0.32,1.63,0.71],['n','3',2.36,2.31],['l',2.27,1.99,2.27,1.15],['l',2.41,0.32,2.91,0.96]]},
  v:{w:2.82, m:[['n','1',0.26,0.83],['a',0.58,1.41,0.3,170,-20],['l',1.47,0.32,2.12,0.83],['a',1.99,1.99,0.3,20,250]]},
  x:{w:3.0, m:[['n','1',0.29,1.15],['a',0.77,1.15,0.5,150,-60],['n','2',2.84,1.15],['a',2.24,1.15,0.5,30,240]]},
  y:{w:2.63, m:[['n','1',-0.38,1.47],['l',-0.26,1.09,0.19,1.9],['n','2',0.79,2.33],['l',0.79,1.99,0.79,1.15],['l',0.83,0.32,1.54,0.77],['n','3',2.36,2.41],['l',2.36,1.99,2.36,1.15],['l',1.28,-2.82,1.6,-2.44]]},
};

/* ---------- 6. NÉT CƠ BẢN (chế độ Luyện nét) ----------
   Mỗi nét: { id, ten, nhom, w: bề rộng (li), path: [...] }
   Đơn vị li; x tính từ mép trái, y tính từ dòng kẻ chân chữ (ĐK1 = 0, ĐK3 = 2).
   Lệnh vẽ (theo đúng thứ tự viết – điểm đầu là điểm đặt bút):
     ['M', x, y]                       đặt bút
     ['L', x, y]                       kẻ thẳng tới
     ['C', x1,y1, x2,y2, x,y]          đường cong (Bézier)
     ['E', cx,cy, rx,ry, gócĐầu, gócCuối]  cung elip (độ; 0 = phải, 90 = lên; tăng = ngược chiều kim đồng hồ) */
const BASIC_STROKES = [
  {id:'hat',     ten:'Nét hất',        nhom:'Nét thẳng', w:1,   path:[['M',0,0.1],['C',0.3,0.3, 0.7,0.8, 1,1.35]]},
  {id:'ngang',   ten:'Nét ngang',      nhom:'Nét thẳng', w:2,   path:[['M',0,1],['L',2,1]]},
  {id:'so',      ten:'Nét sổ',         nhom:'Nét thẳng', w:0.6, path:[['M',0.3,2],['L',0.3,0]]},
  {id:'xientrai',ten:'Nét xiên trái',  nhom:'Nét thẳng', w:1,   path:[['M',0,2],['L',1,0]]},
  {id:'xienphai',ten:'Nét xiên phải',  nhom:'Nét thẳng', w:1,   path:[['M',1,2],['L',0,0]]},
  {id:'mocxuoi', ten:'Nét móc xuôi',   nhom:'Nét móc',   w:1.5, path:[['M',0,1.6],['C',0.25,2.05, 1.05,2.2, 1.2,1.55],['L',1.2,0]]},
  {id:'mocnguoc',ten:'Nét móc ngược',  nhom:'Nét móc',   w:1.5, path:[['M',0.2,2],['L',0.2,0.55],['C',0.2,-0.15, 1.0,-0.15, 1.5,1]]},
  {id:'mochaidau',ten:'Nét móc hai đầu',nhom:'Nét móc',  w:2.4, path:[['M',0,1.6],['C',0.25,2.05, 1.05,2.2, 1.2,1.55],['L',1.2,0.55],['C',1.2,-0.15, 2.0,-0.15, 2.4,1]]},
  {id:'conghophai',ten:'Nét cong hở phải',nhom:'Nét cong', w:1.4, path:[['E',0.75,1, 0.75,1, 45,315]]},
  {id:'conghotrai',ten:'Nét cong hở trái',nhom:'Nét cong', w:1.4, path:[['E',0.65,1, 0.75,1, 135,-135]]},
  {id:'congkin', ten:'Nét cong kín',   nhom:'Nét cong',  w:1.5, path:[['E',0.75,1, 0.75,1, 60,420]]},
  {id:'khuyettren',ten:'Nét khuyết trên',nhom:'Nét khuyết', w:1.4, path:[['M',0,1],['C',0.5,2.2, 1.35,3.9, 1.25,4.55],['C',1.15,5.15, 0.45,5.1, 0.5,4.3],['L',0.5,0]]},
  {id:'khuyetduoi',ten:'Nét khuyết dưới',nhom:'Nét khuyết', w:1.9, path:[['M',0.8,2],['L',0.8,-2.3],['C',0.8,-3.2, 0.05,-3.15, 0.2,-2.4],['C',0.4,-1.5, 1.2,-0.3, 1.9,1]]},
  {id:'khuyetkep',ten:'Nét khuyết kép',nhom:'Nét khuyết', w:2.8, path:[['M',1,2],['L',1,0],['C',0.85,-0.9, 0.05,-2.4, 0.15,-2.85],['C',0.25,-3.25, 0.9,-2.6, 1,0],['L',1.98,2],['C',2.3,2.9, 2.85,4.4, 2.6,4.95],['C',2.4,5.3, 1.95,5.0, 1.98,4],['L',1.98,0]]},
  {id:'thattren',ten:'Nét thắt trên',  nhom:'Nét thắt',  w:2,   path:[['M',0.1,0],['L',0.75,1.75],['C',0.85,2.15, 0.45,2.25, 0.45,1.95],['C',0.45,1.7, 0.9,1.65, 1.3,1.75],['C',1.7,1.85, 1.95,1.5, 2,1.2]]},
  {id:'thatgiua',ten:'Nét thắt giữa',  nhom:'Nét thắt',  w:2.5, path:[['M',0,1],['C',0.3,1.7, 0.85,2.05, 1.2,1.97],['C',1.6,1.88, 1.6,1.35, 1.25,1.15],['C',0.95,0.98, 0.75,1.25, 0.95,1.38],['C',1.2,1.52, 1.45,1.25, 1.45,0.75],['C',1.45,0.05, 1.85,-0.1, 2.1,0.2],['C',2.28,0.45, 2.4,0.75, 2.5,1]]},
];

/* ---------- 7. TIẾNG CÓ NGHĨA (bài tập ghép âm – chế độ Chữ cái) ----------
   Mỗi dòng:   tiếng: gợi ý nghĩa | hình (emoji, có thể bỏ trống)
   App tự tách âm đầu + phần còn lại (b + à, ch + ó, qu + à…).
   Chỉ những tiếng có trong danh sách này mới được dùng để ra bài, nên trẻ không gặp tiếng vô nghĩa.
   (Bản soạn sẵn – cần phụ huynh/giáo viên duyệt) */
const TIENG_DATA = `
bà: bà nội | 👵
bé: em bé | 👶
bê: con bê | 🐄
bò: con bò | 🐄
bơ: quả bơ | 🥑
bố: bố mẹ | 👨
bí: quả bí | 🎃
bể: bể cá | 🐠
ca: ca hát | 🎤
cá: con cá | 🐟
cà: quả cà | 🍆
cô: cô giáo | 👩‍🏫
cờ: lá cờ | 🚩
cú: con cú | 🦉
cụ: cụ già | 👴
dê: con dê | 🐐
dế: con dế | 🦗
dù: cái dù | ☂️
đá: hòn đá | 🪨
đò: con đò | 🛶
đỗ: hạt đỗ | 🫘
đi: đi bộ | 🚶
đỏ: màu đỏ | 🟥
gà: con gà | 🐔
gỗ: khúc gỗ | 🪵
hổ: con hổ | 🐯
hồ: hồ nước | 🏞️
hề: chú hề | 🤡
hè: mùa hè | ☀️
hà: hà mã | 🦛
kẻ: thước kẻ | 📏
lá: chiếc lá | 🍃
lê: quả lê | 🍐
lọ: lọ hoa | 🏺
mẹ: mẹ yêu | 👩
mũ: cái mũ | 🧢
mơ: quả mơ | 🍑
mì: bát mì | 🍜
nơ: cái nơ | 🎀
nụ: nụ hoa | 🌷
rổ: cái rổ | 🧺
rễ: rễ cây | 🌱
sẻ: chim sẻ | 🐦
số: con số | 🔢
sò: con sò | 🦪
tô: cái tô | 🥣
tủ: cái tủ | 🗄️
tê: tê giác | 🦏
vẽ: tập vẽ | 🎨
vở: quyển vở | 📓
ví: cái ví | 👛
xe: xe đạp | 🚲
xô: cái xô | 🪣
xu: đồng xu | 🪙
chó: con chó | 🐕
chè: chè xanh | 🍵
nhà: ngôi nhà | 🏠
thỏ: con thỏ | 🐰
khỉ: con khỉ | 🐒
ghế: cái ghế | 🪑
giỏ: cái giỏ | 🧺
ngô: bắp ngô | 🌽
nghé: con nghé | 🐃
phở: bát phở | 🍲
quà: món quà | 🎁
trà: ấm trà | 🫖
tre: cây tre | 🎋
`;

/* Cặp chữ dễ nhầm (bài tập phân biệt) */
const CONFUSABLE = [['b','d'],['p','q'],['m','n'],['l','h'],['s','x'],['ch','tr'],['g','gh'],['c','k'],['ng','ngh']];

/* ---------- 8. CẶP VẦN DỄ LẪN (bài tập V4 – chế độ Vần) ----------
   Mỗi dòng:   vần1/vần2: từ 🙂, từ 🙂 | từ 🙂, từ 🙂
   (từ bên trái chứa vần1, bên phải chứa vần2; hình có thể bỏ trống) – đã duyệt */
const RHYME_PAIRS_DATA = `
an/ang: cái bàn 🪑, hoa lan 🌸 | cây bàng 🌳, trang sách 📖
ăn/ăng: khăn mặt 🧣, cái chăn 🛏️ | ánh trăng 🌙, cái răng 🦷
ân/âng: cái cân ⚖️, bàn chân 🦶 | nhà tầng 🏢, vâng lời 🙇
en/eng: hoa sen 🪷, cái đèn 💡 | cái xẻng 🪏, cái kẻng 🔔
ên/ênh: ngọn nến 🕯️, con sên 🐌 | bập bênh 🛝, con kênh 🛶
in/inh: đèn pin 🔦, số chín 9️⃣ | cái kính 👓, bình hoa 🏺
un/ung: con giun 🪱, bún chả 🍜 | cái thùng 📦, quả sung 🍈
on/ong: con voi 🐘, ngon miệng 😋 | con ong 🐝, quả bóng ⚽
ôn/ông: số bốn 4️⃣, con chồn 🦦 | dòng sông 🏞️, cái trống 🥁
ai/ay: con nai 🦌, quả vải 🍒 | máy bay ✈️, bàn tay ✋
ao/au: ngôi sao ⭐, con cáo 🦊 | rau cải 🥬, quả cau 🌴
âu/ao: con trâu 🐃, cây cầu 🌉 | con dao 🔪, bao gạo 🛍️
iu/ưu: cái rìu 🪓, líu lo 🐦 | con cừu 🐑, quả lựu 🍎
ui/uôi: cái túi 👜, ngọn núi ⛰️ | quả chuối 🍌, dòng suối 🏞️
ưi/ươi: gửi thư ✉️, ngửi hoa 🌺 | quả bưởi 🍊, cái lưới 🥅
at/ac: bãi cát 🏖️, ca hát 🎤 | bác sĩ 🧑‍⚕️, âm nhạc 🎵
ăt/ăc: đôi mắt 👀, cắt tóc ✂️ | mắc áo 🧥, màu sắc 🌈
ât/âc: mặt đất 🌍, con vật 🐾 | quả gấc 🍅, bậc thang 🪜
ot/oc: chim hót 🐦, quả ngọt 🍬 | con sóc 🐿️, đi học 🎒
ôt/ôc: cà rốt 🥕, số một 1️⃣ | con ốc 🐌, cái cốc 🥛
ut/uc: cái bút ✏️, phút chốc ⏱️ | hoa cúc 🌼, cây trúc 🎋
ưt/ưc: mứt Tết 🍬, đứt dây 🧵 | con mực 🦑, sức khỏe 💪
it/ich: con vịt 🦆, quả mít 🍈 | tờ lịch 📅, chích chòe 🐦
êt/êch: ngày Tết 🧧, dệt vải 🧶 | con ếch 🐸, lệch lạc ↗️
anh/ach: quả chanh 🍋, màu xanh 💚 | quyển sách 📕, nhà khách 🏨
iên/iêng: cô tiên 🧚, bờ biển 🌊 | cái chiêng 🔔, siêng năng 💪
uôn/uông: chuồn chuồn 🪰, khuôn mặt 🙂 | cái chuông 🔔, rau muống 🥬
ươn/ương: khu vườn 🌳, con lươn 🐍 | cái giường 🛏️, tấm gương 🪞
ươc/ươt: giọt nước 💧, cái thước 📏 | lướt sóng 🏄, cầu trượt 🛝
oan/oang: bé ngoan 😊, học toán ➗ | áo choàng 🧥, khoang tàu 🚃
`;

/* ---------- 9. HÌNH CHO TỪ (bài tập chế độ Vần) ----------
   từ: emoji   – từ không có trong danh sách sẽ không có hình */
const WORD_PICS_DATA = `
con chó: 🐕 | ngôi nhà: 🏠 | quả nho: 🍇 | con thỏ: 🐰 | lá thư: ✉️ | bát phở: 🍲 | con khỉ: 🐒 | cái ghế: 🪑
con nghé: 🐃 | cây tre: 🎋 | cá trê: 🐟 | cái giỏ: 🧺 | con quạ: 🐦‍⬛ | bắp ngô: 🌽 | con ngựa: 🐴 | con nai: 🦌
quả vải: 🍒 | con voi: 🐘 | cái còi: 📯 | cái gối: 🛏️ | thổi còi: 📯 | đi bơi: 🏊 | đồ chơi: 🧸 | ngọn núi: ⛰️
cái túi: 👜 | gửi thư: ✉️ | ngửi hoa: 🌺 | bàn tay: ✋ | máy bay: ✈️ | đám mây: ☁️ | cây cối: 🌳 | ngôi sao: ⭐
con cáo: 🦊 | con mèo: 🐈 | cái kéo: ✂️ | rau cải: 🥬 | quả cau: 🌴 | con trâu: 🐃 | cây cầu: 🌉 | cái rìu: 🪓
con cừu: 🐑 | quả lựu: 🍎 | quả cam: 🍊 | số tám: 8️⃣ | cây nấm: 🍄 | đom đóm: ✨ | con tôm: 🦐 | bát cơm: 🍚
que kem: 🍦 | ban đêm: 🌃 | con chim: 🐦 | màu tím: 🟣 | chùm nho: 🍇 | cái bàn: 🪑 | hoa lan: 🌸 | khăn mặt: 🧣
cái chăn: 🛏️ | cái cân: ⚖️ | sân chơi: 🛝 | con ong: 🐝 | số bốn: 4️⃣ | con chồn: 🦦 | con lợn: 🐷 | hoa sen: 🪷
đèn pin: 🔦 | ngọn nến: 🕯️ | con sên: 🐌 | số chín: 9️⃣ | con giun: 🪱 | bún chả: 🍜 | cây bàng: 🌳 | trang sách: 📖
ánh trăng: 🌙 | cái răng: 🦷 | nhà tầng: 🏢 | quả bóng: ⚽ | dòng sông: 🏞️ | cái trống: 🥁 | cái thùng: 📦 | củ gừng: 🫚
quả trứng: 🥚 | quả chanh: 🍋 | màu xanh: 💚 | bập bênh: 🛝 | cái kính: 👓 | bình hoa: 🏺 | xe đạp: 🚲 | cái cặp: 🎒
con cọp: 🐯 | cái hộp: 📦 | lốp xe: 🛞 | lớp học: 🏫 | tia chớp: ⚡ | đôi dép: 🩴 | nhà bếp: 🍳 | búp bê: 🪆
chụp ảnh: 📷 | bãi cát: 🏖️ | ca hát: 🎤 | đôi mắt: 👀 | cắt tóc: ✂️ | mặt đất: 🌍 | chim hót: 🐦 | cà rốt: 🥕
số một: 1️⃣ | quả ớt: 🌶️ | cái vợt: 🏸 | con vẹt: 🦜 | ngày Tết: 🧧 | con vịt: 🦆 | cái bút: ✏️ | bút chì: ✏️
bác sĩ: 🧑‍⚕️ | âm nhạc: 🎵 | mắc áo: 🧥 | màu sắc: 🌈 | bậc thang: 🪜 | con sóc: 🐿️ | đi học: 🎒 | con ốc: 🐌
cái cốc: 🥛 | hoa cúc: 🌼 | cây trúc: 🎋 | con mực: 🦑 | quyển sách: 📕 | con ếch: 🐸 | tờ lịch: 📅 | cây mía: 🎋
con cua: 🦀 | con rùa: 🐢 | quả dưa: 🍉 | trời mưa: 🌧️ | bờ biển: 🌊 | cô tiên: 🧚 | yên xe: 🚲 | tập viết: ✍️
cánh diều: 🪁 | quả chuối: 🍌 | dòng suối: 🏞️ | cánh buồm: ⛵ | chuồn chuồn: 🪰 | khuôn mặt: 🙂 | cái chuông: 🔔 | rau muống: 🥬
con chuột: 🐭 | quả bưởi: 🍊 | cái lưới: 🥅 | con hươu: 🦌 | con bướm: 🦋 | khu vườn: 🌳 | con lươn: 🐍 | cái giường: 🛏️
tấm gương: 🪞 | lướt sóng: 🏄 | cầu trượt: 🛝 | giọt nước: 💧 | cái thước: 📏 | bông hoa: 🌸 | cái loa: 📢 | quê hương: 🏡
tàu thủy: 🚢 | củ khoai: 🍠 | điện thoại: 📱 | bé ngoan: 😊 | học toán: ➗ | áo choàng: 🧥 | hoàng hôn: 🌇 | hoạt hình: 📺
mùa xuân: 🌸 | con thuyền: ⛵ | kể chuyện: 📖 | bông tuyết: ❄️ | trăng khuyết: 🌙 | khoanh tay: 🙇
`;

/* ---------- 10. CẤU TẠO CHỮ THƯỜNG TỪ NÉT CƠ BẢN (bài tập Luyện nét) ----------
   chữ: [các nét theo thứ tự viết]   – mã nét xem ở phần 6 (hat, ngang, so, mocnguoc, congkin…)
   (Bản soạn sẵn – cần phụ huynh/giáo viên duyệt) */
const LETTER_STROKES = {
  a:['congkin','mocnguoc'],            b:['khuyettren','thattren'],        c:['conghophai'],
  d:['congkin','mocnguoc'],            'đ':['congkin','mocnguoc','ngang'], e:['thatgiua'],
  g:['congkin','khuyetduoi'],          h:['khuyettren','mochaidau'],       i:['hat','mocnguoc'],
  k:['khuyettren','thatgiua'],         l:['khuyettren'],                   m:['mocxuoi','mocxuoi','mochaidau'],
  n:['mocxuoi','mochaidau'],           o:['congkin'],                      p:['hat','so','mochaidau'],
  q:['congkin','so'],                  r:['hat','thattren','mocnguoc'],    s:['hat','thattren','conghotrai'],
  t:['hat','mocnguoc','ngang'],        u:['hat','mocnguoc','mocnguoc'],    v:['mochaidau','thattren'],
  x:['conghotrai','conghophai'],       y:['hat','mocnguoc','khuyetduoi'],
};
/* Thêm nét / dấu phụ để được chữ mới (bài tập "Thêm nét còn thiếu") */
const LETTER_ADDONS = [['d','đ','nét ngang'],['o','ô','dấu mũ'],['o','ơ','dấu râu'],['a','ă','dấu trăng'],['a','â','dấu mũ'],['e','ê','dấu mũ'],['u','ư','dấu râu']];

/* ---------- 11. CÂU GỢI Ý THEO CHỦ ĐỀ (bài T2 – Câu · Thơ) – đã duyệt ----------
   chủ đề | hình | từ khoá (cách nhau bằng ·) | câu mẫu  (từ trong *dấu sao* là chỗ để trống ở mức Dễ) */
const CAU_GOI_Y_DATA = `
Con vật | 🐈 | mèo · bắt · chuột | Con *mèo* bắt chuột.
Con vật | 🐕 | chó · giữ · nhà | Con *chó* giữ nhà.
Con vật | 🐔 | gà · gáy · sáng | Con *gà* gáy ò ó o.
Con vật | 🐄 | bò · ăn · cỏ | Con *bò* ăn cỏ.
Con vật | 🐟 | cá · bơi · nước | Con *cá* bơi dưới nước.
Con vật | 🐦 | chim · hót · cành | Chú *chim* hót trên cành.
Con vật | 🐰 | thỏ · ăn · cà rốt | Con *thỏ* ăn cà rốt.
Con vật | 🐘 | voi · vòi · dài | Con *voi* có cái vòi dài.
Con vật | 🦆 | vịt · bơi · ao | Đàn *vịt* bơi dưới ao.
Con vật | 🐝 | ong · hút · mật | Con *ong* hút mật hoa.
Đồ vật | 🪑 | ghế · ngồi | Bé ngồi trên *ghế*.
Đồ vật | ✏️ | bút · viết | Bé cầm *bút* để viết.
Đồ vật | 📕 | sách · đọc | Bé đọc *sách*.
Đồ vật | ⏰ | đồng hồ · giờ | *Đồng hồ* chỉ giờ.
Đồ chơi | 🧸 | gấu bông · ôm | Bé ôm *gấu bông*.
Đồ chơi | 🪁 | diều · bay | Cánh *diều* bay cao.
Đồ chơi | ⚽ | bóng · lăn | Quả *bóng* lăn tròn.
Đồ chơi | 🚗 | ô tô · chạy | Chiếc *ô tô* chạy nhanh.
Gia đình | 👩 | mẹ · nấu cơm | *Mẹ* nấu cơm.
Gia đình | 👨 | bố · đi làm | *Bố* đi làm.
Gia đình | 👵 | bà · kể chuyện | *Bà* kể chuyện cho bé nghe.
Gia đình | 👴 | ông · tưới cây | *Ông* tưới cây.
Gia đình | 👶 | em bé · ngủ | *Em bé* ngủ ngoan.
Đi học | 🏫 | trường · đến | Bé đến *trường*.
Đi học | 👩‍🏫 | cô giáo · dạy | *Cô giáo* dạy bé học.
Đi học | 📓 | vở · viết | Bé viết vào *vở*.
Đi học | 🎒 | cặp · đeo | Bé đeo *cặp* đi học.
Thiên nhiên | ☀️ | mặt trời · chiếu | *Mặt trời* chiếu sáng.
Thiên nhiên | 🌸 | hoa · nở | *Hoa* nở rất đẹp.
Thiên nhiên | 🌳 | cây · xanh | *Cây* xanh tốt.
Thiên nhiên | 🌙 | trăng · sáng | *Trăng* sáng trên trời.
Thiên nhiên | ⭐ | sao · lấp lánh | *Sao* lấp lánh.
Thiên nhiên | 🌈 | cầu vồng · bảy màu | *Cầu vồng* có bảy màu.
Thời tiết | 🌧️ | mưa · rơi | *Mưa* rơi lộp độp.
Thời tiết | ☔ | ô · che | Trời mưa bé che *ô*.
Thời tiết | 🧥 | áo ấm · lạnh | Trời lạnh bé mặc *áo ấm*.
Ăn uống | 🍚 | cơm · ăn | Bé ăn *cơm*.
Ăn uống | 🥛 | sữa · uống | Bé uống *sữa*.
Ăn uống | 🍌 | chuối · vàng | Quả *chuối* màu vàng.
Ăn uống | 🍉 | dưa hấu · đỏ | *Dưa hấu* ruột đỏ.
Âm thanh | 🔔 | chuông · kêu | *Chuông* kêu reng reng.
Âm thanh | 🥁 | trống · đánh | Bé đánh *trống* tùng tùng.
Đi chơi | 🏖️ | biển · tắm | Bé tắm *biển*.
Đi chơi | 🚲 | xe đạp · đạp | Bé đạp *xe đạp*.
Đi chơi | 🛝 | cầu trượt · chơi | Bé chơi *cầu trượt*.
Sở thích | 🎨 | vẽ · tranh | Bé thích *vẽ* tranh.
Sở thích | 🎤 | hát · ca | Bé thích ca *hát*.
Sở thích | 📖 | truyện · đọc | Bé thích đọc *truyện*.
Ở nhà | 🧹 | quét · nhà | Bé *quét* nhà.
Ở nhà | 🪴 | tưới · cây | Bé *tưới* cây.
`;

/* ---------- 12. TÁCH VẾ TỤC NGỮ (bài T4) – đã duyệt ----------
   Mỗi dòng: vế 1 / vế 2.  Nếu vế 2 là cả dòng tiếp theo của bài thì ghi đủ cả hai dòng. */
const TUC_NGU_VE_DATA = `
Uống nước / nhớ nguồn
Ăn quả / nhớ kẻ trồng cây
Không thầy / đố mày làm nên
Có công mài sắt / có ngày nên kim
Học thầy / không tày học bạn
Đi một ngày đàng / học một sàng khôn
Tiên học lễ / hậu học văn
Lá lành / đùm lá rách
Một con ngựa đau / cả tàu bỏ cỏ
Gần mực thì đen / gần đèn thì rạng
Chuồn chuồn bay thấp thì mưa / Bay cao thì nắng bay vừa thì râm
Ráng mỡ gà / có nhà thì giữ
`;

/* ---------- 13. CÂU HỎI ĐỌC HIỂU (bài T9) – đã duyệt ----------
   tên bài | câu hỏi | lựa chọn ; lựa chọn ; lựa chọn   (đáp án đúng có dấu ✓) */
const DOC_HIEU_DATA = `
Công cha như núi Thái Sơn | Bài ca dao nói về ai? | 👨‍👩‍👧 Cha mẹ ✓ ; 👩‍🏫 Cô giáo ; 👫 Bạn bè
Anh em như thể tay chân | Anh em được ví như gì? | ✋ Tay chân ✓ ; 🌳 Cây cối ; ⭐ Ngôi sao
Ơn cha nặng lắm ai ơi | Mẹ mang con mấy tháng? | 9️⃣ Chín tháng ✓ ; 3️⃣ Ba tháng ; 1️⃣ Một tháng
Gió mùa thu mẹ ru con ngủ | Mẹ làm gì cho con ngủ? | 🎶 Ru con ✓ ; 📖 Đọc sách ; 🍚 Nấu cơm
Bầu ơi thương lấy bí cùng | Bầu và bí chung cái gì? | 🪴 Một giàn ✓ ; 🏠 Một nhà ; 🧺 Một rổ
Nhiễu điều phủ lấy giá gương | Người trong một nước phải làm gì? | ❤️ Thương nhau ✓ ; 😠 Giận nhau ; 🏃 Chạy nhảy
Con người có tổ có tông | Sông có gì? | 💧 Có nguồn ✓ ; 🐟 Có cá ; ⛵ Có thuyền
Một cây làm chẳng nên non | Mấy cây chụm lại nên hòn núi cao? | 3️⃣ Ba cây ✓ ; 1️⃣ Một cây ; 2️⃣ Hai cây
Ai ơi bưng bát cơm đầy | Bài ca dao nói về gì? | 🍚 Hạt cơm ✓ ; 🍜 Bát phở ; 🍞 Bánh mì
Trong đầm gì đẹp bằng sen | Trong đầm, hoa gì đẹp nhất? | 🪷 Hoa sen ✓ ; 🌹 Hoa hồng ; 🌻 Hoa hướng dương
Đường vô xứ Nghệ quanh quanh | Non xanh nước biếc đẹp như gì? | 🖼️ Như tranh ✓ ; 🎵 Như bài hát ; 📖 Như sách
Con mèo mà trèo cây cau | Con mèo trèo lên cây gì? | 🌴 Cây cau ✓ ; 🌳 Cây bàng ; 🎋 Cây tre
Con cò bé bé | Con cò đậu ở đâu? | 🎋 Cành tre ✓ ; 🏠 Mái nhà ; 🌳 Cây bàng
Con vỏi con voi | Cái gì của con voi đi trước? | 🐘 Cái vòi ✓ ; 👂 Cái tai ; 〰️ Cái đuôi
Con công hay múa | Bài đồng dao nói về con gì? | 🦚 Con công ✓ ; 🐔 Con gà ; 🦆 Con vịt
Rềnh rềnh ràng ràng | Ngựa ông được ăn gì? | 🌿 Cỏ ✓ ; 🍚 Cơm ; 🍌 Chuối
Dung dăng dung dẻ | Con gì được cho đi học? | 🐐 Con dê ✓ ; 🐸 Con cóc ; 🐔 Con gà
Kéo cưa lừa xẻ | Ông thợ nào khỏe thì được làm gì? | 🍚 Về ăn cơm vua ✓ ; 😴 Đi ngủ ; 🏃 Chạy nhảy
Chi chi chành chành | Bài đồng dao dùng khi nào? | 🎲 Khi chơi trò chơi ✓ ; 📚 Khi học bài ; 🍚 Khi ăn cơm
Nu na nu nống | Củ khoai chấm gì? | 🍯 Mật ✓ ; 🧂 Muối ; 🥛 Sữa
Uống nước nhớ nguồn | Câu tục ngữ dạy bé điều gì? | 🙏 Biết ơn ✓ ; 🏃 Chạy nhanh ; 😴 Ngủ sớm
Có công mài sắt | Mài sắt lâu ngày sẽ thành gì? | 🪡 Cây kim ✓ ; 🔨 Cái búa ; 🔪 Con dao
Lá lành đùm lá rách | Câu tục ngữ khuyên điều gì? | 🤝 Giúp đỡ nhau ✓ ; 😠 Cãi nhau ; 🙈 Trốn tránh
Chuồn chuồn bay thấp thì mưa | Chuồn chuồn bay thấp thì trời thế nào? | 🌧️ Mưa ✓ ; ☀️ Nắng ; 🌥️ Râm
Bé giúp mẹ | Bé giúp mẹ làm gì? | 🥬 Nhặt rau ✓ ; 🚗 Lái xe ; 🎤 Ca hát
Nhà của bé | Nhà bé có vườn gì? | 🥬 Vườn rau ✓ ; 🌸 Vườn hoa ; 🍎 Vườn táo
Cả nhà thương nhau | Ai kể chuyện cho bé? | 👵 Bà ✓ ; 👨 Bố ; 👩 Mẹ
Bé đi học | Cô giáo như thế nào? | 😊 Hiền ✓ ; 😠 Dữ ; 😴 Buồn ngủ
Đồ dùng học tập | Đồ dùng nào để kẻ đường thẳng? | 📏 Thước kẻ ✓ ; ✏️ Bút chì ; 🎒 Cái cặp
Đi công viên | Bé chơi gì ở công viên? | 🛝 Cầu trượt ✓ ; ⚽ Đá bóng ; 🪁 Thả diều
Về quê | Con trâu đang làm gì? | 🌿 Gặm cỏ ✓ ; 🏊 Bơi ; 💤 Ngủ
Bé thích | Bé thích làm gì? | 🎨 Vẽ tranh ✓ ; 🍳 Nấu ăn ; 🚗 Lái xe
Trời xanh mây trắng | Mây màu gì? | ☁️ Trắng ✓ ; 🟦 Xanh ; 🟥 Đỏ
Nắng và mưa | Trời mưa bé mặc gì? | 🧥 Áo mưa ✓ ; 👙 Đồ bơi ; 🧣 Khăn quàng
Đồ chơi của bé | Đồ chơi nào chạy nhanh? | 🚗 Ô tô ✓ ; 🧸 Gấu bông ; 🪆 Búp bê
Tiếng kêu quanh bé | Con gì kêu meo meo? | 🐈 Con mèo ✓ ; 🐕 Con chó ; 🐔 Con gà
Màu sắc | Lá cây màu gì? | 💚 Màu xanh ✓ ; 🟥 Màu đỏ ; 🟨 Màu vàng
Hình dạng | Mặt trăng hình gì? | ⚪ Hình tròn ✓ ; 🔺 Hình tam giác ; 🟦 Hình vuông
Con vật nuôi | Con gì giữ nhà? | 🐕 Con chó ✓ ; 🐈 Con mèo ; 🐔 Con gà
Con vật trong rừng | Con gì có cổ dài? | 🦒 Con hươu ✓ ; 🐒 Con khỉ ; 🐰 Con thỏ
Đồ vật trong nhà | Cái gì để ngồi? | 🪑 Cái ghế ✓ ; 🥛 Cái cốc ; ✏️ Cái bút
Bữa ăn của bé | Bé uống gì? | 🥛 Sữa ✓ ; ☕ Cà phê ; 🍵 Trà
`;
