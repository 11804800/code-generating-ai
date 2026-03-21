
import ContactSectionComponent from './component/ContactSectionComponent'
import HomeComponent from './component/HomeComponent'
import ProfileSectionComponent from './component/ProfileSectionComponent'
import SkillSectionComponent from './component/SkillSectionComponent'
import ThreejsModelComponent from './component/ThreejsModelComponent'

function App() {
  return (
    <>
      <main className='relative'>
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