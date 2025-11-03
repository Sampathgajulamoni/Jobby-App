import './index.css'

import {Component} from 'react'
import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import {BiLinkExternal} from 'react-icons/bi'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import SimilarJobsItem from '../SimilarJobsItem'
import Header from '../Header'
import SkillsCard from '../SkillsCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobData: {},
    similarJobsData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getData()
  }

  getFormattedSimilarData = data => ({
    companyLogoUrl: data.company_logo_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    location: data.location,
    rating: data.rating,
    title: data.title,
  })

  getFormattedData = data => ({
    companyLogoUrl: data.company_logo_url,
    companyWebsiteUrl: data.company_website_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    lifeAtCompany: {
      description: data.life_at_company.description,
      imageUrl: data.life_at_company.image_url,
    },
    location: data.location,
    rating: data.rating,
    title: data.title,
    packagePerAnnum: data.package_per_annum,
    skills: data.skills.map(eachSkill => ({
      imageUrl: eachSkill.image_url,
      name: eachSkill.name,
    })),
  })

  getData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = this.getFormattedData(data.job_details)
      console.log(updatedData)
      const updatedSimilarJobsData = data.similar_jobs.map(eachSimilarJobs =>
        this.getFormattedSimilarData(eachSimilarJobs),
      )
      this.setState({
        jobData: updatedData,
        similarJobsData: updatedSimilarJobsData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <div className="job-item-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => {
    const {match} = this.props
    const {params} = match
    // eslint-disable-next-line
    const {id} = params
    return (
      <div className="job-item-error-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="job-item-failure-img"
        />
        <h1 className="job-item-failure-heading-text">
          Oops! Something Went Wrong
        </h1>
        <p className="job-item-failure-description">
          We cannot seem to find the page you are looking for
        </p>

        <button
          type="button"
          data-testid="button"
          className="job-item-failure-button"
          onClick={this.getJobData}
        >
          Retry
        </button>
      </div>
    )
  }

  renderJobDetailsView = () => {
    const {jobData, similarJobsData} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      lifeAtCompany,
      skills,
    } = jobData
    const {description, imageUrl} = lifeAtCompany

    return (
      <div className="job-item-details-container">
        <div className="jobdetailscontainer">
          <div className="job-details-item">
            <div className="jobcard-item-details">
              <div className="jobcards">
                <div className="card-logo">
                  <img
                    src={companyLogoUrl}
                    alt="job details company logo"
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
              <div className="description-container">
                <h1 className="job-desciption">Description</h1>
                <div className="description-icon">
                  <a href={companyWebsiteUrl} className="visit-name">
                    Visit
                  </a>
                  <BiLinkExternal className="visit-icon" />
                </div>
              </div>
              <p className="job-para">{jobDescription}</p>
              <div className="skills-container">
                <h1 className="skills-title">Skills</h1>
                <ul className="skills-names">
                  {skills.map(eachskils => (
                    <SkillsCard
                      skillsDetails={eachskils}
                      key={eachskils.name}
                    />
                  ))}
                </ul>
              </div>
              <div className="life_of_company">
                <p className="company-desciption">{description}</p>
                <img src={imageUrl} alt="company" className="company-img" />
              </div>
            </div>
          </div>
          <div className="similar-jobs">
            <h1 className="similar-heading">Similar Jobs</h1>
            <div className="similar-jobs-container">
              <ul className="similar-job-card">
                {similarJobsData.map(eachsimilarJobs => (
                  <SimilarJobsItem
                    jobsata={eachsimilarJobs}
                    key={eachsimilarJobs.id}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  renderJobDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetailsView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderJobDetails()}
      </>
    )
  }
}

export default JobItemDetails
