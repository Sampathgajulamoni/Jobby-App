import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {username: '', password: '', submiterror: false, errorMsg: ''}

  onSubmitSucess = jwtToken => {
    const {history} = this.props
    console.log(history)
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({submiterror: true, errorMsg})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
    // console.log(event.target.value)
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
    // console.log(event.target.value)
  }

  submitForm = async event => {
    // console.log(event)
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const loginApiUrl = 'https://apis.ccbp.in/login'
    const option = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(loginApiUrl, option)
    console.log(response)
    const data = await response.json()
    console.log(data)

    if (response.ok === true) {
      this.onSubmitSucess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPassword = () => {
    const {password} = this.state

    return (
      <>
        <label htmlFor="password">PASSWORD</label>
        <input
          type="password"
          id="password"
          value={password}
          placeholder="Your Password"
          onChange={this.onChangePassword}
        />
      </>
    )
  }

  renderuserinput = () => {
    const {username} = this.state

    return (
      <>
        <label htmlFor="username">USERNAME</label>
        <input
          id="username"
          value={username}
          type="text"
          onChange={this.onChangeUsername}
          placeholder="Username"
        />
      </>
    )
  }

  render() {
    const {submiterror, errorMsg} = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-container">
        <div className="loginform">
          <div className="logo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="logo"
              className="logo-img"
            />
          </div>
          <form id="form" onSubmit={this.submitForm}>
            {this.renderuserinput()}
            {this.renderPassword()}
            <button type="submit">Login</button>
            {submiterror && <p className="error-message">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default Login
