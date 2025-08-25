<script>
  import {
    auth,
    provider,
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signInWithEmailLink,
    sendPasswordResetEmail
  } from "$lib/firebase";
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { fly, fade } from 'svelte/transition';

  let email = '';
  let password = '';
  let isRegister = false;
  let message = '';
  let showPassword = false;
  let showForgotPassword = false;
  let showContent = false;

  onMount(() => {
    showContent = true;
    
    if (typeof window !== 'undefined' && isSignInWithEmailLink(auth, window.location.href)) {
      const storedEmail = localStorage.getItem("emailForSignIn");
      if (storedEmail) {
        signInWithEmailLink(auth, storedEmail, window.location.href)
          .then(() => {
            localStorage.removeItem("emailForSignIn");
            goto('/');
          })
          .catch(err => message = err.message);
      }
    }
  });

  function toggleMode() {
    isRegister = !isRegister;
    message = '';
  }

  const togglePasswordVisibility = () => {
    showPassword = !showPassword;
  };

  const toggleForgotPassword = () => {
    showForgotPassword = !showForgotPassword;
    message = '';
  };

  const handleEmailAuth = async () => {
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        message = "Registered and signed in!";
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        message = "Signed in successfully!";
      }
      showContent = false;
      setTimeout(() => goto('/'), 300);
    } catch (err) {
      message = err.message;
    }
  };

  const handlePasswordReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      message = "Password reset email sent! Check your inbox.";
      showForgotPassword = false;
    } catch (err) {
      message = err.message;
    }
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
      showContent = false;
      setTimeout(() => goto('/'), 300);
    } catch (err) {
      message = err.message;
    }
  };

  const sendLink = async () => {
    const actionCodeSettings = {
      url: window.location.href,
      handleCodeInApp: true
    };
    try {
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      localStorage.setItem("emailForSignIn", email);
      message = "Login link sent! Check your inbox.";
    } catch (err) {
      message = err.message;
    }
  };
</script>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    height: 100vh;
  }
  
  .form-container {
    height: 100vh;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  
  .form-container::-webkit-scrollbar {
    display: none;
  }
  
  .password-container {
    position: relative;
  }
  
  .password-toggle {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    color: #9ca3af;
  }
  
  .password-toggle:hover {
    color: #6b7280;
  }

  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal-content {
    background-color: #18181b;
    padding: 2rem;
    border-radius: 0.5rem;
    width: 90%;
    max-width: 400px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 1.5rem;
  }
  
  @media (min-width: 768px) {
    .form-content {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }
</style>

<!-- Main Container -->
<div class="flex flex-col md:flex-row h-screen w-screen bg-black text-white">
  <!-- Left Side - Image (Desktop only) -->
  <div class="hidden md:block md:w-1/2 h-full bg-black overflow-hidden">
    <img 
      src="Logbk.png" 
      alt="ReBike motorcycle" 
      class="w-full h-full object-cover"
    />
  </div>

  <!-- Right Side - Form -->
  <div class="form-container w-full md:w-1/2 bg-zinc-900">
    {#if showContent}
      <div class="form-content w-full max-w-md mx-auto p-6 sm:p-8 md:p-10 lg:p-11">
        <!-- Logo + Heading -->
        <div class="space-y-3 mb-6" in:fly={{ y: 100, duration: 600, delay:700}} out:fade>
          <a href="/">
            <img src="Logo.png" alt="rebike logo" class="h-10 ml-5 w-auto scale-250" />
          </a>
          <h2 class="text-2xl sm:text-3xl font-bold">
            {isRegister ? 'Create an account' : 'Welcome back to ReBike'}
          </h2>
        </div>

        <!-- Form -->
        <div class="space-y-4 mb-6" in:fly={{ y: 100, duration: 600, delay: 800 }} out:fade>
          <input
            type="email"
            bind:value={email}
            placeholder="Email address"
            class="w-full bg-transparent border border-gray-700 rounded px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          
          <!-- Password field -->
          <div class="password-container">
            <input
              type={showPassword ? "text" : "password"}
              bind:value={password}
              placeholder={isRegister ? "Create password (min 6 characters)" : "Password"}
              class="w-full bg-transparent border border-gray-700 rounded px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 pr-10"
            />
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <span class="password-toggle" on:click={togglePasswordVisibility}>
              {#if showPassword}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              {:else}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              {/if}
            </span>
          </div>
        </div>

        <!-- Auth Buttons -->
        <div class="space-y-3 mb-6" in:fly={{ y: 100, duration: 400, delay: 900 }} out:fade>
          <button
            class="w-full bg-[#AE1818] hover:bg-red-600 transition-colors text-white py-3 rounded-3xl font-medium"
            on:click={handleEmailAuth}
          >
            {isRegister ? 'Register' : 'Login'}
          </button>

          <button
            class="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-3xl flex items-center justify-center gap-2"
            on:click={signInWithGoogle}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span>Sign in with Google</span>
          </button>

          <button
            class="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 rounded-3xl flex items-center justify-center gap-2"
            on:click={sendLink}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <span>Sign in with Email Link</span>
          </button>
        </div>

        <!-- Message -->
        {#if message}
          <p class="text-center text-sm text-red-400 py-2 mb-6" in:fly={{ y: 100, duration: 400, delay: 400 }} out:fade>
            {message}
          </p>
        {/if}

        <!-- Links -->
        <div class="text-center space-y-3 text-sm" in:fly={{ y: 100, duration: 400, delay: 600 }} out:fade>
          {#if !isRegister}
            <div>
              <a href="#" on:click={toggleForgotPassword} class="text-gray-400 hover:text-gray-50 hover:underline transition-colors">
                Forgot password?
              </a>
            </div>
          {/if}
          <div class="text-gray-400">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
            <a 
              href="/" 
              on:click|preventDefault={toggleMode} 
              class="text-red-500 hover:text-red-400 hover:underline ml-1 transition-colors"
            >
              {isRegister ? 'Sign In' : 'Sign up'}
            </a>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>

<!-- Forgot Password Modal -->
{#if showForgotPassword}
  <div class="modal-overlay" transition:fade>
    <div class="modal-content" transition:fly={{ y: 50, duration: 400 }}>
      <h3 class="text-xl text-white font-bold mb-4">Reset Password</h3>
      <p class="mb-4 text-white">Enter your email address and we'll send you a link to reset your password.</p>
      
      <input
        type="email"
        bind:value={email}
        placeholder="Email address"
        class="w-full bg-transparent border text-white border-gray-700 rounded px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 mb-4"
      />

      {#if message}
        <p class="text-center text-sm text-red-400 py-2 mb-4">{message}</p>
      {/if}

      <div class="modal-actions">
        <button 
          on:click={toggleForgotPassword}
          class="px-4 py-2 text-gray-400 hover:text-white transition-colors"
        >
          Cancel
        </button>
        <button 
          on:click={handlePasswordReset}
          class="px-4 py-2 bg-[#AE1818] hover:bg-red-600 text-white rounded transition-colors"
        >
          Send Reset Link
        </button>
      </div>
    </div>
  </div>
{/if}