import './index.css'

import {Link} from 'react-router-dom'
import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

const JobCard = props => {
  const {jobData} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobData

  return (
    <Link to={`/jobs/${id}`} className="jobs-link">
      <li className="jobcard-item">
        <div className="jobcards">
          <div className="card-logo">
            <img
              src={companyLogoUrl}
              alt="company logo"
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
          <div className="job-location-container">
            <div className="job-location">
              <div className="location-data">
                <MdLocationOn className="location" />
                <p className="place">{location}</p>
              </div>
              <div className="employ-data">
                <BsFillBriefcaseFill className="employ" />
                <p className="timing-inter">{employmentType}</p>
              </div>
            </div>
            <p className="lpa">{packagePerAnnum}</p>
          </div>
        </div>
        <hr className="horizontal-line-base" />
        <h1 className="job-desciption">Description</h1>
        <p className="job-para">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
