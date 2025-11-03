import './index.css'

import {BsSearch} from 'react-icons/bs'
import ProfileDetails from '../ProfileDetails'

const FilterGroup = props => {
  const onchangeSearchInput = event => {
    const {changeSearchInput} = props
    changeSearchInput(event)
  }

  const onEnterSearchinput = event => {
    const {getJobs} = props
    if (event.key === 'Enter') {
      getJobs()
    }
  }

  const renderSearchInput = () => {
    const {getJobs, searchInput} = props
    return (
      <div className="search-input-job-list-container-mobile">
        <div className="search-input">
          <input
            type="search"
            className="input-search"
            placeholder="Search"
            onChange={onchangeSearchInput}
            onKeyDown={onEnterSearchinput}
            value={searchInput}
          />
          <button type="button" className="button-search" onClick={getJobs}>
            <BsSearch className="search-icon-desktop" />
          </button>
        </div>
      </div>
    )
  }

  const onSelectEmployeeType = event => {
    const {changeEmployeeList} = props
    changeEmployeeList(event.target.value)
  }

  const renderTypeofEmploymet = () => {
    const {employmentTypesList} = props
    return (
      <div className="type-of-employment">
        <h1 className="employment-heading">Type of Employment</h1>
        <ul className="list-items">
          {employmentTypesList.map(eachemploy => (
            <li className="employ-item" key={eachemploy.employmentTypeId}>
              <input
                id={eachemploy.employmentTypeId}
                value={eachemploy.employmentTypeId}
                type="checkbox"
                className="employcheckbox"
                onChange={onSelectEmployeeType}
              />
              <label
                htmlFor={eachemploy.employmentTypeId}
                className="labelname"
              >
                {eachemploy.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const rendersalaryrange = () => {
    const {salaryRangesList} = props
    return (
      <div className="type-of-employment">
        <h1 className="employment-heading">Type of salary</h1>
        <ul className="list-items">
          {salaryRangesList.map(eachsalary => {
            const {changeSalary} = props
            const onClickSalary = () => {
              changeSalary(eachsalary.salaryRangeId)
            }
            return (
              <li
                className="employ-item"
                key={eachsalary.salaryRangeId}
                onClick={onClickSalary}
              >
                <input
                  type="radio"
                  id={eachsalary.salaryRangeId}
                  name="lparadio"
                  className="employcheckbox"
                />
                <label htmlFor={eachsalary.salaryRangeId} className="labelname">
                  {eachsalary.label}
                </label>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  return (
    <div className="filter-section">
      {renderSearchInput()}
      <ProfileDetails />
      <hr className="horizontal-line" />
      {renderTypeofEmploymet()}
      <hr className="horizontal-line" />
      {rendersalaryrange()}
    </div>
  )
}
export default FilterGroup
