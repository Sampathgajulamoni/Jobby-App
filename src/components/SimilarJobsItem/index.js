import './index.css'

import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

const SimilarJobsItem = props => {
  const {jobsata} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = jobsata
  return (
    <li className="jobcard-item-similar">
      <div className="jobcards">
        <div className="card-logo">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="compnay-logo"
          />
          <div className="logo-text">
            <h1 className="logo-title">{title}</h1>
            <div className="rating-text">
              <BsStarFill className="rating-icon" />
              <p className="rating-number">{rating}</p>
            </div>
          </div>
        </div>
        <h1 className="job-desciption">Description</h1>
        <p className="job-para">{jobDescription}</p>
        <div className="location-employee-container">
          <div className="location-container">
            <MdLocationOn className="location-icon" />
            <p className="location-heading">{location}</p>
          </div>
          <div className="employee-type-container">
            <BsFillBriefcaseFill className="brief-case-icon" />
            <p className="employee-type-heading">{employmentType}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobsItem
