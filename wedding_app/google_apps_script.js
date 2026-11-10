/**
 * ==============================================================================
 * GOOGLE APPS SCRIPT - BACKEND TỰ ĐỘNG THU THẬP RSVP & LỜI CHÚC CHO THIỆP CƯỚI
 * ==============================================================================
 * HƯỚNG DẪN TRIỂN KHAI TRONG 3 PHÚT (HOÀN TOÀN MIỄN PHÍ):
 * 
 * BƯỚC 1: Mở Google Sheets mới tại https://sheets.new
 * BƯỚC 2: Đặt tiêu đề cho hàng 1 (A1:G1) gồm:
 *         A: Thời Gian | B: Tên Khách | C: Số Điện Thoại | D: Khách Nhà Nào | 
 *         E: Trạng Thái | F: Số Người Đi Cùng | G: Lời Chúc Phúc
 * BƯỚC 3: Vào menu "Tiện ích mở rộng" (Extensions) -> "Apps Script"
 * BƯỚC 4: Xóa toàn bộ mã mặc định và dán toàn bộ đoạn code bên dưới vào.
 * BƯỚC 5: Bấm nút "Triển khai" (Deploy) góc trên bên phải -> Chọn "Triển khai mới" (New deployment).
 *         - Loại: Chọn "Ứng dụng web" (Web app)
 *         - Mô tả: RSVP Thiệp Cưới
 *         - Thực thi dưới dạng (Execute as): Tôi (Tài khoản của bạn)
 *         - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone) -> RẤT QUAN TRỌNG!
 * BƯỚC 6: Bấm "Triển khai" -> Cấp quyền cho Script nếu được hỏi -> Sao chép URL ứng dụng web (Web App URL).
 * BƯỚC 7: Mở file `config.js` trong thư mục `wedding_app/` và dán URL vào:
 *         endpointUrl: "URL_APPS_SCRIPT_CỦA_BẠN"
 * ==============================================================================
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Khóa 10 giây tránh ghi đè đồng thời

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Tự động tạo hàng tiêu đề nếu bảng tính còn trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời Gian Gửi", 
        "Họ Và Tên", 
        "Số Điện Thoại", 
        "Khách Của Ai", 
        "Trạng Thái", 
        "Người Đi Cùng", 
        "Lời Chúc Phúc"
      ]);
      // Định dạng in đậm hàng tiêu đề
      sheet.getRange("A1:G1").setFontWeight("bold").setBackground("#F3EDE2");
    }

    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var timestamp = data.timestamp || Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    var name = data.name || "Khách mời ẩn danh";
    var phone = data.phone || "";
    var session = data.session || "Bạn chung";
    var status = data.status || "Tham dự";
    var companions = data.companions !== undefined ? data.companions : "0";
    var wish = data.wish || "";

    // Thêm hàng mới vào Google Sheet
    sheet.appendRow([
      timestamp,
      name,
      phone ? "'" + phone : "", // Thêm nháy đơn để không bị mất số 0 đầu của SĐT
      session,
      status,
      companions,
      wish
    ]);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Đã lưu phản hồi thành công vào Google Sheet!",
      data: { name: name, status: status }
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  // Trả về danh sách phản hồi nếu cần đọc trực tiếp từ Sheet
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var rows = sheet.getDataRange().getValues();
    var headers = rows[0];
    var results = [];

    for (var i = 1; i < rows.length; i++) {
      var row = rows[i];
      var record = {};
      for (var j = 0; j < headers.length; j++) {
        record[headers[j]] = row[j];
      }
      results.push(record);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      total: results.length,
      data: results
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
  }
}

