import Icon from './Icon'

const policies = [
  { icon: 'exchange', title: 'Easy exchanges', text: 'Wrong size or colour? Swap it without any hassle.' },
  { icon: 'parcel', title: '7-day returns', text: 'Send it back free of charge within 7 days of delivery.' },
  { icon: 'chat', title: 'Support day and night', text: 'Our team answers your questions 24 hours a day, 7 days a week.' },
]

const OurPolicy = () => (
  <section aria-label='Shopping with us' className='wrap grid gap-10 border-t border-line py-16 md:grid-cols-3 md:gap-14'>
    {policies.map(({ icon, title, text }) => (
      <div key={title} className='flex gap-5'>
        <Icon name={icon} size={30} className='mt-0.5 shrink-0 text-berry' />
        <div>
          <p className='text-lg font-semibold'>{title}</p>
          <p className='mt-1 max-w-[36ch] text-muted'>{text}</p>
        </div>
      </div>
    ))}
  </section>
)

export default OurPolicy
