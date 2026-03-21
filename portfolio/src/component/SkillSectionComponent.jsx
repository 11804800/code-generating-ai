import React from 'react'

function SkillSectionComponent() {
    return (
        <div id='section3' className='w-full h-full relative z-2'>
            <div className='flex flex-col gap-8 px-18 text-white/50 font-extralight titles'>
                <div image-title="tomorrowland" className='text-[90px] hover:text-white skill-heading'>Tomorrowland</div>
                <div image-title="navy-pier" className='text-[90px] hover:text-white skill-heading'>Navy Pier</div>
                <div image-title="msi-chicago" className='text-[90px] hover:text-white skill-heading'>MSI Chicago</div>
                <div image-title="phone" className='text-[90px] hover:text-white skill-heading'>This was Louise Phone</div>
                <div image-title="kikk" className='text-[90px] hover:text-white skill-heading'>KIKK Festival 2018</div>
                <div image-title="kennedy" className='text-[90px] hover:text-white skill-heading'>The Kneddy Center</div>
                <div image-title="opera" className='text-[90px] hover:text-white skill-heading'>Royal Opera of Qallonia</div>
            </div>
            <div className='w-full h-[700px]'></div>
        </div>
    )
}

export default SkillSectionComponent