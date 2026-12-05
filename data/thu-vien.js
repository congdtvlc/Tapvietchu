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
