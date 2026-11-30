<# : -- Phan dau la lenh CMD, phan sau la PowerShell. Bam dup chuot de chay.
@echo off
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~f0'; iex ([IO.File]::ReadAllText($f, [Text.Encoding]::UTF8))"
echo.
pause
exit /b
#>

# ============================================================
#  KSV Tools — cài đặt MÁY PHỤ (chạy một lần, chạy lại cũng được)
#  Cài Git, Node.js, ứng dụng Claude → tải code web về → tạo nhánh riêng
#  → chép sẵn câu lệnh mở đầu cho Claude vào bộ nhớ tạm.
# ============================================================
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$REPO = 'https://github.com/ksv-tools/web.git'

function Buoc($s)  { Write-Host ""; Write-Host "==> $s" -ForegroundColor Cyan }
function Loi($s)   { Write-Host "LỖI: $s" -ForegroundColor Red }
function Lammoi-Path {
  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' +
              [Environment]::GetEnvironmentVariable('Path','User')
}
function Co($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }

function Cai($ten, $wingetId, $lenhKiemTra, $trangTai) {
  if (Co $lenhKiemTra) { Write-Host "  ${ten}: đã có." -ForegroundColor Green; return }
  if (Co 'winget') {
    Write-Host "  Đang cài $ten (có thể hiện cửa sổ hỏi quyền — bấm Yes)..."
    winget install --id $wingetId -e --silent --accept-package-agreements --accept-source-agreements | Out-Host
    Lammoi-Path
  }
  if (-not (Co $lenhKiemTra)) {
    Loi "Chưa cài được $ten tự động. Trang tải sẽ mở ra — cài xong thì chạy lại file này."
    Start-Process $trangTai
    throw "thiếu $ten"
  }
  Write-Host "  ${ten}: cài xong." -ForegroundColor Green
}

try {
  Write-Host "KSV Tools — cài đặt máy phụ" -ForegroundColor Yellow
  Write-Host "Máy phụ chỉ làm trên nhánh riêng; máy chính mới đưa lên web thật."

  # 1. Phần mềm cần có
  Buoc "Bước 1/5: Cài phần mềm"
  Lammoi-Path
  Cai 'Git'     'Git.Git'            'git'  'https://git-scm.com/download/win'
  Cai 'Node.js' 'OpenJS.NodeJS.LTS'  'npm'  'https://nodejs.org/'
  $claudeApp = Test-Path "$env:LOCALAPPDATA\AnthropicClaude"
  if ($claudeApp) { Write-Host "  Ứng dụng Claude: đã có." -ForegroundColor Green }
  elseif (Co 'winget') {
    Write-Host "  Đang cài ứng dụng Claude..."
    winget install --id Anthropic.Claude -e --silent --accept-package-agreements --accept-source-agreements | Out-Host
    if ($LASTEXITCODE -ne 0) { Write-Host "  Không cài tự động được — mở trang tải Claude, anh/chị tự cài." -ForegroundColor Yellow; Start-Process 'https://claude.ai/download' }
  } else { Start-Process 'https://claude.ai/download' }

  # 2. Thư mục để code
  Buoc "Bước 2/5: Chọn thư mục"
  $macDinh = Join-Path $env:USERPROFILE 'Documents\ksv-tools-web'
  $thuMuc = Read-Host "Để code ở đâu? (Enter = $macDinh)"
  if ([string]::IsNullOrWhiteSpace($thuMuc)) { $thuMuc = $macDinh }
  $thuMuc = $thuMuc.Trim('"', ' ')

  # 3. Tải code về (hoặc cập nhật nếu đã có)
  Buoc "Bước 3/5: Tải code web từ GitHub"
  if (Test-Path (Join-Path $thuMuc '.git')) {
    Write-Host "  Đã có code ở $thuMuc — cập nhật bản mới nhất."
    git -C $thuMuc fetch origin | Out-Host
  } else {
    git clone $REPO $thuMuc | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "không tải được code (kiểm tra mạng)" }
  }
  Set-Location $thuMuc

  # 4. Thư viện của web
  Buoc "Bước 4/5: Cài thư viện (npm install, mất vài phút)"
  npm install --no-audit --no-fund | Out-Host
  if ($LASTEXITCODE -ne 0) { throw "npm install lỗi" }

  # 5. Nhánh riêng cho công cụ
  Buoc "Bước 5/5: Tạo nhánh riêng"
  Write-Host "  Tên ngắn của công cụ, chữ thường không dấu, nối bằng gạch ngang."
  Write-Host "  Ví dụ: thoi-han-to-tung"
  do { $slug = (Read-Host "Tên công cụ").Trim().ToLower() } until ($slug -match '^[a-z0-9]+(-[a-z0-9]+)*$')
  $nhanh = "tool/$slug"
  git show-ref --verify --quiet "refs/heads/$nhanh"
  if ($LASTEXITCODE -eq 0) { git checkout $nhanh | Out-Host; git merge origin/main | Out-Host }
  else {
    $coTrenGit = git ls-remote --heads origin $nhanh
    if ($coTrenGit) { git checkout -b $nhanh "origin/$nhanh" | Out-Host }
    else { git checkout -b $nhanh origin/main | Out-Host }
  }
  if (-not (git config user.name)) {
    $ten = Read-Host "Tên hiển thị khi lưu code (ví dụ tên tài khoản GitHub)"
    git config --global user.name $ten
  }
  if (-not (git config user.email)) {
    $mail = Read-Host "Email tài khoản GitHub"
    git config --global user.email $mail
  }
  Write-Host "  Đẩy nhánh lên GitHub — nếu hiện cửa sổ đăng nhập GitHub, hãy đăng nhập bằng tài khoản có quyền vào ksv-tools."
  git push -u origin $nhanh | Out-Host
  if ($LASTEXITCODE -ne 0) { Write-Host "  Chưa đẩy được (chưa đăng nhập?). Không sao — lúc Claude đẩy code sẽ hỏi lại." -ForegroundColor Yellow }

  # Câu mở đầu cho Claude
  $cau = @"
Đây là MÁY PHỤ của dự án KSV Tools. Đọc kỹ CLAUDE.md (nhất là mục "Làm việc nhiều máy" và "Trạng thái").
Tôi làm trên nhánh $nhanh — tuyệt đối không đẩy lên main.
Việc hôm nay: làm công cụ "$slug" ở app/cong-cu/$slug/ (khai báo trong lib/tools.ts), chạy thử bằng npm run dev.
Cuối buổi: ghi việc dở vào mục Trạng thái trong CLAUDE.md (ghi rõ máy phụ, nhánh $nhanh), commit và đẩy nhánh này lên.
"@
  Set-Clipboard -Value $cau

  Write-Host ""
  Write-Host "XONG." -ForegroundColor Green
  Write-Host "Code ở: $thuMuc   ·   Nhánh: $nhanh"
  Write-Host ""
  Write-Host "Việc tiếp theo:" -ForegroundColor Yellow
  Write-Host " 1. Mở ứng dụng Claude → tab Code → chọn thư mục: $thuMuc"
  Write-Host " 2. Bấm Ctrl+V vào ô chat (câu mở đầu đã chép sẵn), sửa phần 'Việc hôm nay' nếu cần, rồi gửi."
  Write-Host ""
  Write-Host "Câu đã chép:" -ForegroundColor DarkGray
  Write-Host $cau -ForegroundColor DarkGray
  Start-Process explorer.exe $thuMuc
}
catch {
  Loi $_.Exception.Message
  Write-Host "Sửa xong thì bấm đúp chạy lại file này — các bước đã xong sẽ được bỏ qua."
}
