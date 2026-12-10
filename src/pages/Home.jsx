import PageTitle from '../components/PageTitle'
import MainLayout from '../layouts/MainLayout'

const photos = [
  {
    title: 'Team Meeting',
    image: '/images/Banner.jpg',
  },
]

function Home() {
  return (
    <MainLayout>

     <PageTitle title="Wellcom to Blue Horizon Travel"/>

     <div className="flex justify-center items-center gap-4 flex-wrap">
        <img src="images/Banner.jpg" alt="" className="w-full cover-object max-w-xl"/>
      </div>
     

      

    </MainLayout>
  )
}

export default Home