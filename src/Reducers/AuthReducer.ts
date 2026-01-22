// reducer/authReducer.ts

export interface AuthState {
  user: string | null;      
  token: string;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  user: null,
  token: localStorage.getItem("user") || "",
  isAuthenticated: !!localStorage.getItem("user"),
  loading: false,
  error: null,
};

export type Action =
  | { type: "LOGIN_START" }
  | {
      type: "LOGIN_SUCCESS";
      payload: {
        user: string;
        token: string;
      };
    }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" };

export const authReducer = (
  state: AuthState,
  action: Action
): AuthState => {
  switch (action.type) {
    case "LOGIN_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "LOGIN_SUCCESS":
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
      };

    case "LOGIN_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "LOGOUT":
      return {
        ...initialAuthState,
        token: "",
        isAuthenticated: false,
      };

    default:
      return state;
  }
};
