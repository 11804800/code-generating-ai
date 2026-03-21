
import ContactSectionComponent from './component/ContactSectionComponent'
import HomeComponent from './component/HomeComponent'
import ProfileSectionComponent from './component/ProfileSectionComponent'
import SkillSectionComponent from './component/SkillSectionComponent'
import ThreejsModelComponent from './component/ThreejsModelComponent'

function App() {
  return (
    <>
      <main className='relative'>
        <div className="images fixed top-0 left-0 h-full w-full ">
          <img id='tomorrowland' src="/tommorowland.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='navy-pier' src="/navy-pier.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='msi-chicago' src="/msi-chicago.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='phone' src="/phone.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='kikk' src="/kikk.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='kennedy' src="/kennedy.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
          <img id='opera' src="/opera.png" alt="" className='w-full h-full object-cover absolute top-0 left-0 opacity-0' />
        </div>
        <ThreejsModelComponent />
        <HomeComponent />
        <ProfileSectionComponent />
        <SkillSectionComponent />
        <ContactSectionComponent />
      </main>
    </>
  )
}

export default App