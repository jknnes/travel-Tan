import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

function About() {
  return (
    <MainLayout>
      <PageTitle title="ติดต่อเรา" />

      <h2 className="font-bold">Blue Horizon Travel</h2>

      <div className="mt-1">
        <span className="font-bold">ที่อยู่: </span>
        <span className="text-gray-700">9157 ถนนเรย์เวนอร์ อังกฤษ</span>
      </div>
      <div className="mt-1">
        <span className="font-bold">โทรศัพท์: </span>
        <span className="text-gray-700">05-423-12548</span>
      </div>
      <div className="mt-1">
        <span className="font-bold">อีเมล: </span>
        <span className="text-gray-700">BlueHorizonTravel@gmail.com</span>
      </div>
    </MainLayout>
  )
}

export default About