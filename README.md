# 💰 Withdrawal Management System

ระบบจัดการการถอนเงินที่พัฒนาด้วย Next.js, TypeScript, Tailwind CSS และ Zustand

## 🚀 Features

- ✅ แสดงรายการถอนเงินพร้อมสถานะต่างๆ (Pending, Processing, Completed, Failed, Canceled)
- ✅ สร้างรายการถอนเงินใหม่พร้อม Form Validation
- ✅ กรองและค้นหารายการด้วย Status และ Search Query
- ✅ อัปโหลดไฟล์พร้อม Preview (รูปภาพ, วิดีโอ, เอกสาร)
- ✅ แสดง Timeline ประวัติการเปลี่ยนแปลงสถานะ
- ✅ ดูรายละเอียดแบบเต็มของแต่ละรายการ
- ✅ แสดง Statistics แบบ Real-time
- ✅ Responsive Design ใช้งานได้ทุกอุปกรณ์
- ✅ Global State Management ด้วย Zustand
- ✅ Mock API สำหรับ Development

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3, Ant Design
- **State Management**: Zustand
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📦 Installation & Setup

```bash
# 1. Clone repository
git clone <your-repo-url>
cd withdrawal-system

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# Navigate to http://localhost:3000
```

## โครงสร้าง

```
withdrawal-system/
├── src/
│   ├── app/
│   │   ├── page.tsx              # หน้าหลัก
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── WithdrawalList.tsx    # แสดงรายการ
│   │   ├── WithdrawalForm.tsx    # ฟอร์มสร้างรายการ
│   │   ├── WithdrawalDetail.tsx  # รายละเอียด
│   │   ├── FilterBar.tsx         # ค้นหาและกรอง
│   │   └── FileUpload.tsx        # อัปโหลดไฟล์
│   ├── store/
│   │   └── withdrawalStore.ts    # Zustand store
│   ├── types/
│   │   └── withdrawal.ts         # TypeScript types
│   ├── lib/
│   │   ├── mockData.ts           # ข้อมูลตัวอย่าง
│   │   └── mockApi.ts            # Mock API functions
└── README.md
```

## 🎯 Key Features Explained

### 1. Global State Management with Zustand
- จัดการ state ส่วนกลางแบบรวมศูนย์ เพื่อลดปัญหา prop drilling
- มี computed values เช่น getFilteredWithdrawals() และ getStats()
- มี actions สำหรับจัดการข้อมูล เช่น fetchWithdrawals(), createWithdrawal() และการจัดการ filter
- ออกแบบด้วยแนวคิด TypeScript-first มีการกำหนด type ให้ state และ actions อย่างครบถ้วน
*** เหตุผลที่เลือกใช้ Zustand แทน Redux ***
- ที่ผมเลือกใช้ Zustand เนื่องจากโปรเจกต์นี้มี state ที่ถูกใช้งานร่วมกันหลายส่วนและข้ามหลายหน้า เช่น
รายการถอนเงิน (list), การกรองข้อมูล (filter), หน้ารายละเอียด (detail), ฟอร์ม (form) และการอัปโหลดไฟล์ (file upload)

- เมื่อผมเปรียบเทียบกับ Redux แล้ว Zustand มี API ที่เรียบง่ายและมี boilerplate น้อยกว่า
ช่วยให้โครงสร้างโค้ดสะอาด อ่านง่าย และดูแลรักษาได้ง่ายขึ้นครับ
นอกจากนี้ยังสามารถแก้ปัญหา prop drilling ได้ดีกว่าการใช้ React Context เพียงอย่างเดียวด้วย

- การเลือกใช้ Zustand จึงช่วยให้ระบบสามารถขยายต่อได้ในอนาคต
ขณะเดียวกันก็ยังเหมาะสมกับขนาดและความซับซ้อนของโปรเจกต์นี้

### 2. Form Validation
- ตรวจสอบฟิลด์ที่จำเป็น (userName, accountNumber, bank)
- ตรวจสอบจำนวนเงินต้องมากกว่า 0
- แสดง Error Messages แบบ Real-time

### 3. File Upload & Preview
- รองรับไฟล์: รูปภาพ (jpg, png, gif), วิดีโอ (mp4, mov), เอกสาร (pdf)
- ตรวจสอบขนาดไฟล์ไม่เกิน 10MB
- Preview รูปภาพและวิดีโอก่อนอัปโหลด
- ลบไฟล์ได้ก่อนส่งฟอร์ม

### 4. Filter & Search
- กรองตามสถานะ: ทั้งหมด, รอดำเนินการ, กำลังดำเนินการ, สำเร็จ, ล้มเหลว, ยกเลิก
- ค้นหาด้วย: ชื่อผู้ใช้, เลขบัญชี, Transaction ID, ธนาคาร
- Real-time filtering (ไม่ต้องกดปุ่มค้นหา)

### 5. Status History Timeline
- แสดงประวัติการเปลี่ยนแปลงสถานะพร้อม timestamp
- Timeline แบบ vertical พร้อม icons
- รองรับการแสดงวันที่และเวลาในรูปแบบภาษาไทย

## 🔧 Technical Decisions & Trade-offs

### Why Zustand for State Management?
- **Simple API**: เขียนง่ายกว่า Redux และ Context API
- **No Boilerplate**: ไม่ต้องมี Provider wrapper
- **Performance**: Re-render เฉพาะ components ที่ใช้ state นั้นๆ
- **DevTools Support**: รองรับ Redux DevTools
- **TypeScript First**: Type-safe ตั้งแต่ออกแบบ
- **Small Bundle**: เพียง ~1KB

**Architecture Benefits**:
- Centralized State: จัดการ state ทั้งหมดที่เดียว
- Computed Values: มี selector functions สำหรับ derived state
- Easy Testing: Test store แยกจาก components ได้

### Why Next.js?
- **Server-Side Rendering**: เพิ่มประสิทธิภาพการโหลดหน้าเว็บ
- **App Router**: โครงสร้างที่ทันสมัยและยืดหยุ่น
- **Built-in Optimization**: Image optimization, code splitting

### Why TypeScript?
- **Type Safety**: ลดข้อผิดพลาดในการพัฒนา
- **Better IDE Support**: Auto-completion และ IntelliSense
- **Maintainability**: โค้ดอ่านง่าย เข้าใจง่าย

### Why Tailwind CSS v3? ที่ผมต้องดรอปเวอร์ชั่นลงมาจาก v4 -> v3 เพราะยังมีบาง feature ที่ยังไม่ลองรับใน Next
- **Rapid Development**: เขียน CSS ได้เร็วขึ้น
- **Consistency**: Design system ที่สม่ำเสมอ
- **Small Bundle Size**: ใช้เฉพาะ classes ที่จำเป็น
- **Stable**: v3 มีความเสถียรสูงกว่า v4

### Mock API Implementation
- ใช้ `setTimeout` เพื่อจำลอง network latency
- เก็บข้อมูลใน memory (state) ไม่มี persistence
- เหมาะสำหรับ development และ testing

**Trade-off**: เมื่อ refresh หน้าเว็บ ข้อมูลที่สร้างใหม่จะหายไป
**Solution for Production**: เชื่อมต่อกับ Backend API จริง

## Sample Data

ระบบมีข้อมูลตัวอย่าง 3 รายการ:

1. **WD_001**: Somchai - BBL - ฿2,500 (Pending)
2. **WD_002**: Wirat - KBANK - ฿1,200 (Processing)
3. **WD_003**: Naphat - SCB - ฿5,000 (Completed)
*** สามารถสร้าง Mock Data เพิ่มหลังจากนี้ได้ครับ ***

## UI/UX Highlights

- **Clean & Modern Design**: ดีไซน์สะอาตาแบบ Minimalist
- **Intuitive Navigation**: ใช้งานง่าย เข้าใจง่าย
- **Responsive Layout**: ใช้งานได้ดีทุกขนาดหน้าจอ
- **Smooth Animations**: Transitions และ hover effects
- **Loading States**: แสดงสถานะ loading ชัดเจน
- **Error Handling**: แสดง error messages ที่เข้าใจง่าย

## Deployment

### Vercel (Recommended)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel
```

### Netlify
```bash
# 1. Build project
npm run build

# 2. Deploy dist folder to Netlify
```

## API Specification (Mock)

### GET /api/withdrawals
```typescript
Response: Withdrawal[]
```

### GET /api/withdrawals/:id
```typescript
Response: Withdrawal | null
```

### POST /api/withdrawals
```typescript
Request: WithdrawalFormData
Response: Withdrawal (201 Created)
```

### POST /api/uploads (optional)
```typescript
Request: File
Response: { id: string, url: string }
```

## 📄 Acceptance Criteria ✅

- [x] Application startup ด้วย `npm run dev` ไม่มี error
- [x] List & Filter Features ทำงานได้ครบถ้วน
- [x] Form Validation ตรวจสอบข้อมูลถูกต้อง
- [x] File Upload & Preview ทำงานได้สมบูรณ์
- [x] Status History แสดง timeline พร้อม timestamp
- [x] Error Handling จัดการ errors ได้ดี
- [x] Documentation: README ครบถ้วน ชัดเจน

## 📝 Future Improvements

- [ ] เชื่อมต่อกับ Backend API จริง
- [ ] เพิ่ม Authentication & Authorization
- [ ] Export รายงานเป็น PDF/Excel
- [ ] Notification system (Real-time updates)
- [ ] Dark mode support
- [ ] Unit tests & E2E tests
- [ ] Pagination สำหรับรายการเยอะๆ
- [ ] Advanced filtering (วันที่, ช่วงเวลา, จำนวนเงิน)

**Quality over quantity** - โปรเจคนี้ผมเน้นคุณภาพของโค้ดและการนำไปใช้ต่อได้ในอนาคต, ประสบการณ์ผู้ใช้ User UX/UI, และการจัดการ state ที่มีประสิทธิภาพ