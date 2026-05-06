// login.js — Log into TestHive with given credentials
//
// Usage in YAML:
//   - login:
//       username: "devicelab"
//       password: "robustest"
//
// Or with variables:
//   - login:
//       username: "${TEST_USER}"
//       password: "${TEST_PASS}"

maestro.waitForAnimationToEnd()
maestro.tapOn({ id: "username-input" })
maestro.inputText(args.username)
maestro.tapOn({ id: "password-input" })
maestro.inputText(args.password)
maestro.tapOn({ id: "login-button" })

// Wait for products screen to confirm login
maestro.assertVisible({ id: "products-screen" })

output.loginStatus = "success"
output.loggedInUser = args.username
