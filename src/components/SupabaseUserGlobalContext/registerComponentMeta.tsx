import { GlobalContextMeta } from "@plasmicapp/host";
import type { SupabaseUserGlobalContextProps } from ".";

export const SupabaseUserGlobalContextMeta : GlobalContextMeta<SupabaseUserGlobalContextProps> = {
  name: "SupabaseUserGlobalContext",
<<<<<<< HEAD
  props: {
      defaultRedirectOnLoginSuccess: "string",
  },
  importPath: "./index",
  providesData: true,
  globalActions: {
    login: {
=======
  description: "Provides Supabase authentication with improved error handling and loading states",
  props: {
    defaultRedirectOnLoginSuccess: {
      type: "string",
      description: "Default URL to redirect to after successful login (if not specified in action)",
      displayName: "Default Login Success Redirect"
    },
  },
  importPath: "./index",
  providesData: true,
  
  // Data that is available in Plasmic Studio
  // Access via: $globalContext.SupabaseUser.XXX
  globalContextData: {
    user: {
      type: "object",
      description: "Current authenticated user object (null if not logged in)"
    },
    error: {
      type: "string",
      description: "Current error message (null if no error)"
    },
    isLoading: {
      type: "boolean",
      description: "True when an authentication action is in progress"
    },
    lastAction: {
      type: "string",
      description: "Name of the last authentication action that was executed"
    },
    lastActionSuccess: {
      type: "boolean",
      description: "True if last action succeeded, false if failed, null if no action yet"
    }
  },
  
  globalActions: {
    login: {
      description: "Login with email and password",
>>>>>>> f984d3b (Initial commit)
      parameters: [
        {
          name: "email",
          type: "string",
<<<<<<< HEAD
=======
          required: true,
          description: "User's email address"
>>>>>>> f984d3b (Initial commit)
        },
        {
          name: "password",
          type: "string",
<<<<<<< HEAD
        },
        {
          name:"successRedirect",
          type: "string"
        }
      ],
    },
    requestMagicLinkToEmail: {
      parameters: [
        {
          name: "email",
          type: "string",
        },
        {
          name: "createUserIfNotFound",
          type: "boolean",
          displayName: "If the email does not belong to an existing user, should a new user be signed up?"
        },
        {
          name: "userMetadata",
          displayName: "Optional Custom user metadata if user is signed up (object with key:value pairs)",
          type: "object"
=======
          required: true,
          description: "User's password"
>>>>>>> f984d3b (Initial commit)
        },
        {
          name: "successRedirect",
          type: "string",
<<<<<<< HEAD
          displayName: "Optional URL to redirect to if request succeeds. Leave blank to stay on same page."
        },
        {
          name:"emailRedirect",
          type: "string",
          displayName: "Optional URL of page to redirect to when user clicks the emailed OTP link"
        }
      ],
    },
    signup: {
=======
          required: false,
          displayName: "Success Redirect URL",
          description: "Optional: URL to redirect to after successful login. If empty, uses defaultRedirectOnLoginSuccess or reloads page."
        }
      ],
    },
    
    requestMagicLinkToEmail: {
      description: "Send a magic link (OTP) to user's email for passwordless login",
>>>>>>> f984d3b (Initial commit)
      parameters: [
        {
          name: "email",
          type: "string",
<<<<<<< HEAD
        },
        {
          name: "password",
          type: "string",
        },
        {
          name:"successRedirect",
          type: "string"
        },
        {
          name: "emailRedirect",
          type: "string"
        },
        {
          name: "userMetadata",
          displayName: "Custom user metadata (object with key:value pairs)",
          type: "object"
        }
      ],
    },
    logout: {
      parameters: [
        {
          name:"successRedirect",
          type: "string"
        }
      ]
    },
    resetPasswordForEmail: {
      parameters: [
        {
        name: "email",
        type: "string",
        },
        {
          name: "redirectTo",
          displayName: 'URL of page to redirect to when user clicks email link',
          type: "string",
        }
      ],
    },
    updateUserPassword: {
      parameters: [
        {
        name: "password",
        type: "string",
        },
      ],
    },
    updateUser: {
=======
          required: true,
          description: "User's email address"
        },
        {
          name: "createUserIfNotFound",
          type: "boolean",
          required: true,
          displayName: "Create new user if email not found?",
          description: "If true, creates a new user account if the email doesn't exist"
        },
        {
          name: "userMetadata",
          displayName: "User Metadata (optional)",
          type: "object",
          required: false,
          description: "Optional custom user metadata if a new user is created (object with key:value pairs)"
        },
        {
          name: "successRedirect",
          type: "string",
          required: false,
          displayName: "Success Redirect URL (optional)",
          description: "Optional: URL to redirect to immediately after magic link is sent successfully. Leave blank to stay on same page."
        },
        {
          name: "emailRedirect",
          type: "string",
          required: false,
          displayName: "Email Link Redirect URL (optional)",
          description: "Optional: URL to redirect to when user clicks the magic link in their email"
        }
      ],
    },
    
    signup: {
      description: "Create a new user account with email and password",
      parameters: [
        {
          name: "email",
          type: "string",
          required: true,
          description: "User's email address"
        },
        {
          name: "password",
          type: "string",
          required: true,
          description: "User's password"
        },
        {
          name: "successRedirect",
          type: "string",
          required: false,
          displayName: "Success Redirect URL (optional)",
          description: "Optional: URL to redirect to after successful signup"
        },
        {
          name: "emailRedirect",
          type: "string",
          required: false,
          displayName: "Email Confirmation Redirect URL (optional)",
          description: "Optional: URL to redirect to when user clicks email confirmation link"
        },
        {
          name: "userMetadata",
          displayName: "User Metadata (optional)",
          type: "object",
          required: false,
          description: "Optional custom user metadata (object with key:value pairs)"
        }
      ],
    },
    
    logout: {
      description: "Log out the current user",
      parameters: [
        {
          name: "successRedirect",
          type: "string",
          required: false,
          displayName: "Success Redirect URL (optional)",
          description: "Optional: URL to redirect to after successful logout. If empty, page will reload."
        }
      ]
    },
    
    resetPasswordForEmail: {
      description: "Send a password reset email to the user",
      parameters: [
        {
          name: "email",
          type: "string",
          required: true,
          description: "User's email address"
        },
        {
          name: "redirectTo",
          displayName: "Password Reset Page URL (optional)",
          type: "string",
          required: false,
          description: "Optional: URL of page to redirect to when user clicks the password reset link in their email"
        }
      ],
    },
    
    updateUserPassword: {
      description: "Update the current user's password (user must be authenticated)",
>>>>>>> f984d3b (Initial commit)
      parameters: [
        {
          name: "password",
          type: "string",
<<<<<<< HEAD
          displayName: "New password value (optional)"
=======
          required: true,
          displayName: "New Password",
          description: "The new password for the user"
        },
      ],
    },
    
    updateUser: {
      description: "Update the current user's profile information (user must be authenticated)",
      parameters: [
        {
          name: "password",
          type: "string",
          required: false,
          displayName: "New Password (optional)",
          description: "Optional: Update the user's password"
>>>>>>> f984d3b (Initial commit)
        },
        {
          name: "email",
          type: "string",
<<<<<<< HEAD
          displayName: "New email value (optional)"
=======
          required: false,
          displayName: "New Email (optional)",
          description: "Optional: Update the user's email address"
>>>>>>> f984d3b (Initial commit)
        },
        {
          name: "phone",
          type: "string",
<<<<<<< HEAD
          displayName: "New phone value (optional)"
        },
        {
          name: "userMetadata",
          displayName: "New user metadata (object with key:value pairs) (optional)",
          type: "object"
        },
        {
          name: "emailRedirect",
          displayName: "Optional URL to redirect the user to when they click the link to confirm email address change",
          type: "string"
=======
          required: false,
          displayName: "New Phone (optional)",
          description: "Optional: Update the user's phone number"
        },
        {
          name: "userMetadata",
          displayName: "New User Metadata (optional)",
          type: "object",
          required: false,
          description: "Optional: Update user metadata (object with key:value pairs)"
        },
        {
          name: "emailRedirect",
          displayName: "Email Change Confirmation URL (optional)",
          type: "string",
          required: false,
          description: "Optional: URL to redirect to when user clicks the link to confirm email address change"
>>>>>>> f984d3b (Initial commit)
        },
        {
          name: "nonce",
          type: "string",
<<<<<<< HEAD
          displayName: "New nonce value (optional)"
        }
      ],
    },
=======
          required: false,
          displayName: "Nonce (optional)",
          description: "Optional: New nonce value for additional security"
        }
      ],
    },
    
    clearError: {
      description: "Clear the current error message and reset lastActionSuccess state",
      parameters: [],
    },
>>>>>>> f984d3b (Initial commit)
  },
};