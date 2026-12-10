import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import ToursCard from '../components/ToursCard'

function Tours() {
  const Tours = [
    {
      id: 1,
      name: 'ทะเลกระบี่-หมู่เกาะพีพี ',
      type: 'ในประเทศ',
      duration: '3',
      price: '4900',
      image: '/images/1.jpg',
    },
    {
      id: 2,
      name: 'ดอยอินทนนท์-เชียงใหม่',
      type: 'ในประเทศ',
      duration: '4',
      price: '6500',
      image: '/images/2.jpg',
    },
    {
      id: 3,
      name: 'โตเกียว-ฟูจ',
      type: 'ต่างประเทศ',
      duration: '5',
      price: '32900',
      image: '/images/3.jpg',
    },
    {
      id: 4,
      name: 'เที่ยวโซลตามรอยซีรีส์ดัง ',
      type: 'ต่างประเทศ',
      duration: '4',
      price: '21500',
      image: '/images/4.jpg',
    },
    
  ]

  return (
    <MainLayout>

      <PageTitle title="แพคเกจทัวร์"/>

      <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-4">

        {Tours.map((Tours) => (
          <ToursCard
            key={Tours.id}
            name={Tours.name}
            type={Tours.type}
            duration={Tours.duration}
            price={Tours.price}
            image={Tours.image}
          />
        ))}

      </div>

    </MainLayout>
  )
}

export default Tours