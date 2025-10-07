import React from "react";
import { DataProvider } from "@plasmicapp/host";
import { GlobalActionsProvider } from "@plasmicapp/host";
import { useState, useEffect, useMemo } from "react";
import createClient from '../../utils/supabase/component'
import getErrMsg from "../../utils/getErrMsg";
import type { AuthTokenResponse } from "@supabase/supabase-js";

<<<<<<< HEAD
// Note on using window.location for redirects/reloads in this component, instead of Next.js Router

// Context:
// Next.js <Link> components prefetch pages in the background for faster navigation
// This can cause unexpected behaviour when using Middleware for login protecting pages (eg redirect to /login if not logged in)

// Scenario:
// 1. User is not logged in and visits a page that contains a <Link> to a private page
// 2. <Link> prefetches the private page. Middleware runs caching that a redirect to /login should occur if <Link> clicked
// 3. User logs in and we do NOT use window.locatoin.reload or window.location.href to redirect/reload
// 4. User clicks the <Link> to the private page, but due to cached prefetch, they are redirected to /login still

// Issue:
// Middleware runs during prefetch, but not during actual navigation, causing outdated auth state checks

// Solution:
// Use window.location.reload() or window.location.href for redirects/reloads after login/logout
// This invalidates prefetched pages, ensuring middleware runs again based on the new auth state


interface DataProviderData {
  user: AuthTokenResponse["data"]["user"] | null;
  error: string | null;
=======
interface DataProviderData {
  user: AuthTokenResponse["data"]["user"] | null;
  error: string | null;
  isLoading: boolean;
  lastAction: string | null;
  lastActionSuccess: boolean | null;
>>>>>>> f984d3b (Initial commit)
}

interface UserMetadata {
  [index: string]: number | string | boolean | object;
}

<<<<<<< HEAD
=======
interface ActionResult {
  success: boolean;
  error?: string;
  message?: string;
}

>>>>>>> f984d3b (Initial commit)
export interface SupabaseUserGlobalContextProps {
  children: React.ReactNode;
  defaultRedirectOnLoginSuccess?: string;
}

export const SupabaseUserGlobalContext = ({children, defaultRedirectOnLoginSuccess}: SupabaseUserGlobalContextProps) => {
  
<<<<<<< HEAD
  //Setup state
  const [user, setUser] = useState<AuthTokenResponse["data"]["user"] | null>(null);
  const [error, setError] = useState<string | null>(null);

  //Helper function to get the user and save to state
  async function getUserAndSaveToState() {

    const supabase = createClient();

    //Get the session from stored credentials (not from the server)
=======
  // Setup state
  const [user, setUser] = useState<AuthTokenResponse["data"]["user"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [lastActionSuccess, setLastActionSuccess] = useState<boolean | null>(null);

  // Helper function to get the user and save to state
  async function getUserAndSaveToState() {
    const supabase = createClient();

    // Get the session from stored credentials (not from the server)
>>>>>>> f984d3b (Initial commit)
    let { data: getSessionData, error: getSessionError } = await supabase.auth.getSession();
    if (getSessionError) {
      throw getSessionError;
    }

<<<<<<< HEAD
    //If no session, set user to null
=======
    // If no session, set user to null
>>>>>>> f984d3b (Initial commit)
    if(!getSessionData.session) {
      setUser(null);
      setError(null)
      return;
    }

<<<<<<< HEAD
    //If there is a session, save the user to state
=======
    // If there is a session, save the user to state
>>>>>>> f984d3b (Initial commit)
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error(error);
      throw error;
    }
    setUser(data?.user);
<<<<<<< HEAD

  }

  //On initial load, set the session to state
=======
  }

  // Helper to track action start
  const startAction = (actionName: string) => {
    setIsLoading(true);
    setLastAction(actionName);
    setLastActionSuccess(null);
    setError(null);
  };

  // Helper to track action success
  const successAction = (message?: string) => {
    setIsLoading(false);
    setLastActionSuccess(true);
    setError(null);
  };

  // Helper to track action failure
  const failAction = (errorMsg: string) => {
    setIsLoading(false);
    setLastActionSuccess(false);
    setError(errorMsg);
  };

  // On initial load, set the session to state
>>>>>>> f984d3b (Initial commit)
  useEffect(() => {
    getUserAndSaveToState();
  }, [])

<<<<<<< HEAD
  //Global actions that can be called from plasmic studio
  const actions = useMemo(
    () => ({
      //Login
      login: async (email: string, password: string, successRedirect: string) => {
        try {
=======
  // Global actions that can be called from plasmic studio
  const actions = useMemo(
    () => ({
      // Login
      login: async (email: string, password: string, successRedirect?: string): Promise<ActionResult> => {
        startAction('login');
        
        try {
          // Validate inputs
          if (!email || !password) {
            const msg = 'Email und Passwort sind erforderlich';
            failAction(msg);
            return { success: false, error: msg };
          }

>>>>>>> f984d3b (Initial commit)
          const supabase = createClient();
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
<<<<<<< HEAD
=======
          
>>>>>>> f984d3b (Initial commit)
          if (error) {
            throw error;
          }
          
<<<<<<< HEAD
          //Save the session to state
          setUser(data?.session?.user);
          
          //Reset errors if present
          setError(null);

          //Redirect or reload on success
          if(successRedirect ?? defaultRedirectOnLoginSuccess){
            window.location.href = successRedirect ?? defaultRedirectOnLoginSuccess;
=======
          // Save the session to state
          setUser(data?.session?.user);
          successAction('Login erfolgreich');

          // Redirect or reload on success
          if(successRedirect ?? defaultRedirectOnLoginSuccess){
            window.location.href = successRedirect ?? defaultRedirectOnLoginSuccess ?? '';
>>>>>>> f984d3b (Initial commit)
          } else {
            window.location.reload();
          }
          
<<<<<<< HEAD
          return;

        } catch (e) {
          setError(getErrMsg(e))
          return;
        }
      },

      //requestMagicLinkToEmail
=======
          return { success: true, message: 'Login erfolgreich' };

        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Request Magic Link To Email
>>>>>>> f984d3b (Initial commit)
      requestMagicLinkToEmail: async (
        email: string, 
        createUserIfNotFound: boolean, 
        userMetadata?: UserMetadata,
        successRedirect?: string, 
        emailRedirect?: string
<<<<<<< HEAD
      ) => {
        try {
=======
      ): Promise<ActionResult> => {
        startAction('requestMagicLinkToEmail');
        
        try {
          // Validate inputs
          if (!email) {
            const msg = 'Email ist erforderlich';
            failAction(msg);
            return { success: false, error: msg };
          }

>>>>>>> f984d3b (Initial commit)
          const supabase = createClient();

          const options = {
            emailRedirectTo: emailRedirect || undefined,
            data: userMetadata || undefined,
            shouldCreateUser: createUserIfNotFound ? true : false
          }

          const { error } = await supabase.auth.signInWithOtp({
            email,
            options
          });

<<<<<<< HEAD
          // Throw errors if present
=======
>>>>>>> f984d3b (Initial commit)
          if (error) {
            throw error;
          }

<<<<<<< HEAD
          // Save the session to state
          // Unless there's already a logged in user,
          // It's likely there will be no session to save to state
          await getUserAndSaveToState();

          //Reset errors to nothing since it succeeded
          setError(null);

          //Redirect on success
          //Reload is not required
=======
          await getUserAndSaveToState();
          successAction('Magic Link wurde gesendet');

          // Redirect on success
>>>>>>> f984d3b (Initial commit)
          if(successRedirect){
            window.location.href = successRedirect;
          }
          
<<<<<<< HEAD
          return;

        } catch (e) {
          setError(getErrMsg(e))
          return;
        }

      },

      //Logout
      logout: async (successRedirect: string) => {
        try {
          const supabase = createClient();
          const { error } = await supabase.auth.signOut();
          if (error) {
            throw error;
          }
          //Reset the session in state
          setUser(null);

          //Reset errors if present
          setError(null);

          //Redirect or reload on success
          if(successRedirect) {
            window.location.href = successRedirect;
            // router.push(successRedirect);
=======
          return { success: true, message: 'Magic Link wurde an deine Email gesendet' };

        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Logout
      logout: async (successRedirect?: string): Promise<ActionResult> => {
        startAction('logout');
        
        try {
          const supabase = createClient();
          const { error } = await supabase.auth.signOut();
          
          if (error) {
            throw error;
          }
          
          // Reset the session in state
          setUser(null);
          successAction('Logout erfolgreich');

          // Redirect or reload on success
          if(successRedirect) {
            window.location.href = successRedirect;
>>>>>>> f984d3b (Initial commit)
          } else {
            window.location.reload();
          }

<<<<<<< HEAD
          return;
        } catch (e) {
          setError(getErrMsg(e))
          return;
        }
      },
      //signUp
      signup: async (email: string, password: string, successRedirect: string, emailRedirect?: string, userMetadata?: UserMetadata) => {
        try {
=======
          return { success: true, message: 'Logout erfolgreich' };
          
        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Sign Up
      signup: async (
        email: string, 
        password: string, 
        successRedirect?: string, 
        emailRedirect?: string, 
        userMetadata?: UserMetadata
      ): Promise<ActionResult> => {
        startAction('signup');
        
        try {
          // Validate inputs
          if (!email || !password) {
            const msg = 'Email und Passwort sind erforderlich';
            failAction(msg);
            return { success: false, error: msg };
          }

>>>>>>> f984d3b (Initial commit)
          const supabase = createClient();
          let options = Object.assign({},
            userMetadata && { data: userMetadata },
            emailRedirect && { emailRedirectTo: emailRedirect },
          )

          const { error } = await supabase.auth.signUp({ 
            email, 
            password,
            options 
          });
<<<<<<< HEAD
          if (error) throw error;
          await getUserAndSaveToState();

          setError(null);

          //Redirect or reload on success
=======
          
          if (error) throw error;
          
          await getUserAndSaveToState();
          successAction('Registrierung erfolgreich');

          // Redirect or reload on success
>>>>>>> f984d3b (Initial commit)
          if(successRedirect) {
            window.location.href = successRedirect;
          } else {
            window.location.reload();
          }
          
<<<<<<< HEAD
          // There is potential to include a signup redirect here that would redirect to a page provided in an action parameter
          return true;
        } catch (e) {
          setError(getErrMsg(e))
          return false;
        }
      },
      //resetPassword
      resetPasswordForEmail: async (email: string, redirectTo?: string) => {
        try {
=======
          return { success: true, message: 'Registrierung erfolgreich' };
          
        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Reset Password For Email
      resetPasswordForEmail: async (email: string, redirectTo?: string): Promise<ActionResult> => {
        startAction('resetPasswordForEmail');
        
        try {
          // Validate inputs
          if (!email) {
            const msg = 'Email ist erforderlich';
            failAction(msg);
            return { success: false, error: msg };
          }
>>>>>>> f984d3b (Initial commit)

          const options = {
            redirectTo: redirectTo || undefined
          }

          const supabase = createClient();
          const { error } = await supabase.auth.resetPasswordForEmail(
<<<<<<< HEAD
            email, // this auth function takes its parameters slightly differently. It doesn't accept named parameters like the other supabase.auth functions.
            options
          );
          if (error) throw error;
          await getUserAndSaveToState();
          setError(null);
          return;
        } catch (e) {
          setError(getErrMsg(e))
          return;
        }
      },
      // Update User Password
        // This action/function assumes the user has an active session (either by having "Logged in" or clicking the password reset confirmation from a recovery email)
        // Currently this can be used by any authenticated user to change their password without having to re-enter their exisiting password
        // There is likely a more robust way to perform this - 
        // i.e. requiring an expiring token to be passed in the /changepassword URL, validating the token against the supabase DB, only displaying the page if the toekn was valid, otherwise redirect
      updateUserPassword: async (password: string) => {
        try {
=======
            email,
            options
          );
          
          if (error) throw error;
          
          await getUserAndSaveToState();
          successAction('Password-Reset Email gesendet');
          
          return { success: true, message: 'Password-Reset Link wurde an deine Email gesendet' };
          
        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Update User Password
      updateUserPassword: async (password: string): Promise<ActionResult> => {
        startAction('updateUserPassword');
        
        try {
          // Validate inputs
          if (!password) {
            const msg = 'Neues Passwort ist erforderlich';
            failAction(msg);
            return { success: false, error: msg };
          }

>>>>>>> f984d3b (Initial commit)
          const supabase = createClient();
          const { error } = await supabase.auth.updateUser({
            password: password
          });
<<<<<<< HEAD
          if (error) throw error;
          await getUserAndSaveToState();
          setError(null);
          return;
        } catch (e) {
          setError(getErrMsg(e))
          return;
        }
      },
      // Update user
      // This action/function assumes the user has an active session (either by having "Logged in" or clicking the password reset confirmation from a recovery email)
      // Full-option user update function using same underlying method as updateUserPassword
=======
          
          if (error) throw error;
          
          await getUserAndSaveToState();
          successAction('Passwort erfolgreich aktualisiert');
          
          return { success: true, message: 'Passwort wurde erfolgreich aktualisiert' };
          
        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Update User
>>>>>>> f984d3b (Initial commit)
      updateUser: async (
        password?: string, 
        email?: string, 
        phone?: string, 
        userMetadata?: UserMetadata, 
        emailRedirect?: string,
        nonce?: string
<<<<<<< HEAD
      ) => {
        try {
=======
      ): Promise<ActionResult> => {
        startAction('updateUser');
        
        try {
          // Validate that at least one field is provided
          if (!password && !email && !phone && !userMetadata && !nonce) {
            const msg = 'Mindestens ein Feld muss aktualisiert werden';
            failAction(msg);
            return { success: false, error: msg };
          }

>>>>>>> f984d3b (Initial commit)
          const supabase = createClient();
          const { error } = await supabase.auth.updateUser(
            {
              password: password || undefined,
              email: email || undefined,
              phone: phone || undefined,
              data: userMetadata || undefined,
              nonce: nonce || undefined,
            },
            {
              emailRedirectTo: emailRedirect || undefined
            }
          );
<<<<<<< HEAD
          if (error) throw error;
          await getUserAndSaveToState();
          setError(null);
          return;
        } catch (e) {
          setError(getErrMsg(e))
          return;
        }
      },
=======
          
          if (error) throw error;
          
          await getUserAndSaveToState();
          successAction('Profil erfolgreich aktualisiert');
          
          return { success: true, message: 'Profil wurde erfolgreich aktualisiert' };
          
        } catch (e) {
          const errMsg = getErrMsg(e);
          failAction(errMsg);
          return { success: false, error: errMsg };
        }
      },

      // Clear error (useful for dismissing error messages in UI)
      clearError: () => {
        setError(null);
        setLastActionSuccess(null);
      },
>>>>>>> f984d3b (Initial commit)
    }),
    [defaultRedirectOnLoginSuccess]
  );
  
<<<<<<< HEAD
  //Setup the data that will be passed as global context to Plasmic studio
  const dataProviderData: DataProviderData = {
    user,
    error,
  };

  //Render the actual components
=======
  // Setup the data that will be passed as global context to Plasmic studio
  const dataProviderData: DataProviderData = {
    user,
    error,
    isLoading,
    lastAction,
    lastActionSuccess,
  };

  // Render the actual components
>>>>>>> f984d3b (Initial commit)
  return (
    <GlobalActionsProvider
      contextName="SupabaseUserGlobalContext"
      actions={actions}
    >
      <DataProvider name="SupabaseUser" data={dataProviderData}>
        {children}
      </DataProvider>
    </GlobalActionsProvider>
  );
};