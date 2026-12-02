"use client"

import { useActionState } from "react"
import { registerUser, type RegisterState } from "../actions/users"

const initialState: RegisterState = {
  errors: {},
  values: { username: "", name: "" },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label htmlFor="username">Username</label>{" "}
          <input
            id="username"
            type="text"
            name="username"
            defaultValue={state.values.username}
          />
          {state.errors.username && (
            <p data-testid="username-error" style={{ color: "red" }}>
              {state.errors.username}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="name">Name</label>{" "}
          <input
            id="name"
            type="text"
            name="name"
            defaultValue={state.values.name}
          />
          {state.errors.name && (
            <p data-testid="name-error" style={{ color: "red" }}>
              {state.errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="password">Password</label>{" "}
          <input id="password" type="password" name="password" />
          {state.errors.password && (
            <p data-testid="password-error" style={{ color: "red" }}>
              {state.errors.password}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="passwordConfirm">Confirm Password</label>{" "}
          <input
            id="passwordConfirm"
            type="password"
            name="passwordConfirm"
          />
          {state.errors.passwordConfirm && (
            <p data-testid="passwordConfirm-error" style={{ color: "red" }}>
              {state.errors.passwordConfirm}
            </p>
          )}
        </div>
        <button type="submit" data-testid="register-button">
          Register
        </button>
      </form>
    </div>
  )
}
