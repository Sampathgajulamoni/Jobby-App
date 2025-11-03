import './index.css'

const SkillsCard = props => {
  const {skillsDetails} = props
  const {imageUrl, name} = skillsDetails
  return (
    <li className="list-skills">
      <div className="skills">
        <img src={imageUrl} alt={name} className="sklls-img" />
        <h1 className="skills-para">{name}</h1>
      </div>
    </li>
  )
}

export default SkillsCard
