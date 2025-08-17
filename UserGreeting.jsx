
import PropTypes from "prop-types";
function UserGreeting(props) {

  const WelcomeMessage = <h2 className="Welcome-message">
    Welcome{props.username}
  </h2>

  const LoginPrompt = <h2 className="login-prompt">
    Please Login to continue
  </h2>

  return (props.isLoggedIn ? WelcomeMessage : LoginPrompt);


}
UserGreeting.prototypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string,
}
UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: "Guest"
}
export default UserGreeting