import '../styles/WhyWhistle.css'

const WHY_FEATURES = [
  {
    image: '/src/assets/9.png',
    title: 'Custom-made & invisible',
    description: 'Tailored for your teeth and smile with a clear, discreet appearance.',
  },
  {
    image: '/src/assets/11.png',
    title: 'Predictable results',
    description: 'Advanced 3D modeling and AI technology for precise planning and predictable results.',
  },
  {
    image: '/src/assets/10.png',
    title: 'Partnership with Clove Dental',
    description: 'Led by highly experienced Orthodontists of Clove Dental and Whistle that have corrected over 2 lakh smiles.',
  },
  {
    image: '/src/assets/12.png',
    title: 'Unlimited Aligners*',
    description: 'Unlimited aligners and doctor consults at no extra cost.',
  },
]

export default function WhyWhistle() {
  return (
    <section className="why">
      <div className="container">
        <h2 className="section-title">Why Whistle?</h2>

        <div className="why__grid">
          {WHY_FEATURES.map((feature, i) => (
            <div className="why-card" key={i}>
              <div className="why-card__image-wrap">
                <img src={feature.image} alt={feature.title} />
              </div>
              <div className="why-card__content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
