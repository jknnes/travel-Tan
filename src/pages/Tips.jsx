import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const Tips = () => {
  return (
    <MainLayout>
      <PageTitle title="เคล็ดลับการท่องเที่ยว" />

      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#800020]">
            คู่มือเตรียมตัวเดินทางอย่างมั่นใจกับ Blue Horizon Travel
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            การวางแผนที่ดีช่วยให้ทุกการเดินทางราบรื่น ลดความผิดพลาดหน้างาน
            และใช้เวลาพักผ่อนได้อย่างคุ้มค่า
            รวบรวมข้อควรรู้สำคัญตั้งแต่ก่อนออกเดินทางจนถึงระหว่างทริปไว้ในหน้าเดียว
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#800020]">
              1. การเตรียมเอกสารและการจองล่วงหน้า
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600">
              <li>
                ตรวจสอบวันหมดอายุของหนังสือเดินทางให้เหลืออย่างน้อย 6 เดือน
                และสำรองไฟล์เอกสารสำคัญทั้งแบบรูปภาพและกระดาษ
              </li>
              <li>
                ยืนยันกำหนดการเที่ยวบิน ที่พัก และจุดนัดหมายรถรับส่งล่วงหน้า
                อย่างน้อย 48 ชั่วโมงก่อนเดินทาง
              </li>
              <li>
                ศึกษากฎระเบียบการเข้าเมือง ข้อกำหนดศุลกากร
                และเงื่อนไขการนำของเหลวขึ้นเครื่องบินของแต่ละเส้นทาง
              </li>
            </ul>
          </section>

          <section className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#800020]">
              2. การจัดกระเป๋าและเลือกเครื่องแต่งกาย
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600">
              <li>
                เช็กพยากรณ์อากาศล่วงหน้าและจัดเสื้อผ้าแบบเลเยอร์ที่สวมใส่ซ้อนกันได้ง่าย
                เหมาะกับการเปลี่ยนแปลงของอุณหภูมิ
              </li>
              <li>
                เลือกรองเท้าเดินสบายที่ใช้งานมาแล้วก่อนออกทริป
                เพื่อลดอาการเมื่อยล้าหรือรองเท้ากัดระหว่างเดินชมเมือง
              </li>
              <li>
                แยกของใช้จำเป็น ยาประจำตัว อะแดปเตอร์แปลงปลั๊ก
                และพาวเวอร์แบงก์ไว้ในกระเป๋าถือขึ้นเครื่อง
              </li>
            </ul>
          </section>

          <section className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#800020]">
              3. การเดินทางและบริหารงบประมาณระหว่างทริป
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600">
              <li>
                เผื่อเวลาเดินทางไปสถานีรถไฟ ท่าเรือ หรือสนามบินเสมอ
                โดยเฉพาะช่วงชั่วโมงเร่งด่วนหรือวันหยุดยาว
              </li>
              <li>
                แบ่งเงินสดสกุลท้องถิ่น บัตรเครดิต/เดบิต และช่องทางชำระเงินดิจิทัลแยกกัน
                เพื่อความปลอดภัยหากเกิดเหตุฉุกเฉิน
              </li>
              <li>
                บันทึกค่าใช้จ่ายรายวันและเก็บใบเสร็จสำคัญ
                เพื่อควบคุมงบประมาณไม่ให้บานปลายตลอดการเดินทาง
              </li>
            </ul>
          </section>

          <section className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#800020]">
              4. การดูแลสุขภาพและมารยาทท้องถิ่น
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600">
              <li>
                พกหน้ากากอนามัย เจลแอลกอฮอล์ ยาแก้เมารถ ยาสามัญประจำตัว
                และทำประกันการเดินทางที่ครอบคลุมค่ารักษาพยาบาล
              </li>
              <li>
                เคารพขนบธรรมเนียม ข้อห้ามในศาสนสถานหรือพื้นที่ชุมชน
                และสอบถามก่อนถ่ายภาพบุคคลหรือพื้นที่ส่วนบุคคล
              </li>
              <li>
                บันทึกเบอร์ติดต่อฉุกเฉิน สถานทูต และช่องทางติดต่อทีมงาน
                Blue Horizon Travel ไว้ในเครื่องเสมอ
              </li>
            </ul>
          </section>
        </div>

        <div className="rounded-lg bg-gray-50 p-5 text-sm text-gray-600">
          <p className="font-semibold text-gray-800">
            สรุปเช็กลิสต์ก่อนออกเดินทาง:
          </p>
          <p className="mt-1 leading-relaxed">
            เอกสารครบถ้วน การเดินทางตรงเวลา สภาพร่างกายพร้อม
            และเข้าใจวัฒนธรรมท้องถิ่น เพียงเท่านี้ก็ช่วยให้ทุกทริปเป็นความทรงจำที่ดี
            และปลอดภัยตลอดเส้นทาง
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

export default Tips