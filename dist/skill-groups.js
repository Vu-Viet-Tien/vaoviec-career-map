// Nhóm kỹ năng dùng để ước tính "Phù hợp X% kỹ năng lõi" trên Career Map (map-extras.js).
// Tên kỹ năng trong 01_CAREER_MAP gần như không trùng giữa các nghề (256 tên, chỉ 28 tên lặp lại), nên so khớp theo nhóm:
// một kỹ năng thuộc nhóm nào khi tên (bỏ dấu, chữ thường) chứa một trong các từ khoá của nhóm.
// Sửa/thêm từ khoá ở đây khi dữ liệu nghề thay đổi. Một kỹ năng có thể thuộc nhiều nhóm.
const SKILL_GROUPS = [
  ["data", "Phân tích dữ liệu", ["du lieu", "sql", "thong ke", "truc quan", "dashboard", "excel", "so lieu", "bao cao so", "phan tich chenh lech", "a/b", "chi so", "kpi", "do luong", "python", "mo hinh hoa", "kho du lieu", "dinh luong", "thu nghiem", "metadata", "chuyen doi"]],
  ["research", "Nghiên cứu & phân tích vấn đề", ["nghien cuu", "phan tich", "danh gia", "chan doan", "xu ly van de", "tu duy", "insight", "tham dinh", "kiem tra tinh", "theo doi thong tin"]],
  ["writing", "Viết & trình bày", ["viet", "bien tap", "trinh bay", "dien giai", "thuyet trinh", "tai lieu hoa", "soan", "noi dung", "ke chuyen", "copy", "bao cao", "tai lieu"]],
  ["comms", "Giao tiếp & phối hợp", ["giao tiep", "phoi hop", "lam viec voi", "thuyet phuc", "lang nghe", "quan he", "ket noi", "doi ngoai", "truyen thong noi bo", "dieu phoi", "xung dot"]],
  ["process", "Quy trình & điều phối", ["quy trinh", "tien do", "dieu phoi", "du an", "ke hoach", "hoach dinh", "lap lich", "thoi han", "uu tien", "quan ly ho so", "van hanh", "to chuc", "quan tri thay doi", "su co", "phat sinh", "tai lieu", "trien khai"]],
  ["finance", "Tài chính & kế toán", ["tai chinh", "ke toan", "ngan sach", "dong tien", "dinh gia", "tin dung", "thue", "chi phi", "gia von", "cong no", "hach toan", "doi chieu", "ngan hang", "dau tu", "mo hinh tai chinh", "bao cao tai chinh", "giao dich", "danh muc", "doi soat", "thu hoi"]],
  ["risk", "Rủi ro, kiểm soát & tuân thủ", ["rui ro", "kiem soat", "tuan thu", "kiem toan", "phap ly", "quy dinh", "chinh sach", "bao mat", "aml", "gian lan", "kiem tra du lieu", "chat luong du lieu", "bang chung", "ho so lam viec"]],
  ["sales", "Bán hàng & khách hàng", ["ban hang", "khach hang", "dam phan", "tu van", "cham soc", "cskh", "lead", "pipeline", "crm", "tai khoan", "hop dong", "chao gia", "co hoi", "don hang", "doi tac", "su dung"]],
  ["marketing", "Marketing & thương hiệu", ["marketing", "thuong hieu", "quang cao", "seo", "noi dung so", "mang xa hoi", "kenh", "chien dich", "khuyen mai", "media", "influencer", "affiliate", "pr", "su kien", "trade", "tang truong", "phan khuc", "nguoi dung", "cong dong", "giu chan", "loyalty", "nhan dien", "thong diep", "ra mat", "doi tuong"]],
  ["people", "Nhân sự & con người", ["tuyen dung", "ung vien", "nhan su", "phong van", "dao tao", "nang luc", "dai ngo", "luong", "phuc loi", "hieu suat", "gan ket", "van hoa", "nhan vien", "to chuc", "lao dong", "cv"]],
  ["supply", "Chuỗi cung ứng & vận hành", ["kho", "ton kho", "van chuyen", "giao nhan", "logistics", "xuat nhap khau", "hai quan", "mua hang", "nha cung cap", "du bao", "nhu cau", "cung ung", "san xuat", "vat tu", "chung tu", "nguon cung", "bao gia", "lo hang"]],
  ["product", "Sản phẩm & công nghệ", ["san pham", "user story", "yeu cau", "nghiep vu", "he thong", "erp", "phan mem", "kiem thu", "trai nghiem", "ux", "giai phap", "tich hop", "cong nghe", "quy trinh so"]]
];
