import {Link} from 'react-router-dom'

import './index.css'

import Header from '../Header'

const Home = () => (
  <div>
    <Header />
    <div className="banner">
      <div className="banner-container">
        <h1 className="banner-heading">
          Find The Job That <br /> Fits Your Life
        </h1>
        <p className="banner-paragraph">
          Millions of people are searching for jobs, salary{' '}
          <br className="hide-on-mobile" /> information, company reviews. Find
          the job that fits your <br className="hide-on-mobile" /> abilities and
          potential.
        </p>
        <Link to="/jobs">
          <button type="button" className="find-button">
            Find Jobs
          </button>
        </Link>
      </div>
    </div>
  </div>
)

export default Home
