import React from 'react'
import assets from '../assets/assets'
import Title from './Title'

const Services = () => {
    const servicesData =[
        {
            title:'Advertising',
            description:'We turn bold ideas into powerful digital solutions that connect, engage...',
            icon: assets.ads_icon
        },
        {
            title:'Content marketing',
            description:'We help you execute your plan and deliver results.',
            icon: assets.marketing_icon
        },
        {
            title:'Content writing',
            description:'We help you create a marketing strategy that drives results.',
            icon: assets.content_icon
        },
        {
            title:'Social Media',
            description:'We help you build a strong social media presence and engage with your audience.',
            icon: assets.ads_icon
        },
    ]
        
    
  return (
    <div id='services' className='relative flex flex-col items-center gap-8 px-4 sm:px-12 lg:px-24 xl:px-40
    pt-30 text-gray-700 dark:text-white'>
        <img src={assets.bgImage2} className='absolute -top-110 -left-70 -z-1 dark:hidden' alt="" />
        <Title title='How can we help?' desc='From strategy to execution, we craft digital solutions that move your business forward.'/>
        <div className='flex flex-col md:grid grid-cols-2 '>
            {servicesData.map((service,index)=>(
                <div className='max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 
                dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10 hover:scale-102 duration-500 transition-all'>
                    <div className='flex items-center gap-10 p-8   transition-all rounded-[10px]
                    bg-white dark:bg-gray-900 relative z-5'>
                        <div className='bg-gray-100 dark:bg-gray-700 rounded-full'>
                            <img src={service.icon} alt="" className='max-w-24 bg-white dark:bg-gray-900 rounded-full m-2'/>
                        </div>
                        <div className='flex-1'>
                            <h3 className='font-bold'>{service.title}</h3>
                            <p className='text-sm mt-2'>{service.description}</p>
                        </div>
                    </div>
        
                </div>
            ))}
        </div>
    </div>
  )
}

export default Services