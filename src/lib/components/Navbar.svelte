<script>
  import { onMount } from 'svelte';
  import { fly } from 'svelte/transition';
  import { auth } from '$lib/firebase';
  import { signOut } from '$lib/firebase';
  import { goto } from '$app/navigation';

  let isOpen = false;
  let mounted = false;
  let user = null;
  
  onMount(() => {
      mounted = true;
      auth.onAuthStateChanged((u) => {
          user = u;
      });
  });
  
  const handleLogout = async () => {
      try {
          await signOut(auth);
          goto('/');
      } catch (error) {
          console.error(error);
      }
  };
</script>

<!-- Navbar -->
<nav class="fixed w-full z-50 bg-black/50 backdrop-blur-md text-white shadow-md">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
      <div class="flex-shrink-0 flex items-center">
          <a href="/">
              <img src="Logo.png" alt="rebike logo" class="h-10 w-auto scale-250" />
          </a>
      </div>
      
      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center space-x-8">
          <div class="flex space-x-8">
              <a href="/" class="text-white hover:text-red-500 text-lg font-medium transition duration-300">Home</a>
              <a href="./About" class="text-white hover:text-red-500 text-lg font-medium transition duration-300">About Us</a>
              <div class="relative group">
                  <button class="text-white hover:text-red-500 text-lg font-medium flex items-center transition duration-300">
                      Used Bikes
                      <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                  </button>
                  <div class="absolute right-0 left-0 top-9 hidden group-hover:block bg-black/90 backdrop-blur-md shadow-xl rounded-md w-50 py-2 z-50 border border-gray-700/50">
                      <a href="/" class="block px-4 py-2 text-white hover:text-red-500 text-lg font-medium transition duration-300">Modified Bikes</a>
                      <a href="./Old Bikes" class="block px-4 py-2 text-white hover:text-red-500 text-lg font-medium transition duration-300">Old bikes</a>
                  </div>
              </div>
              <a href="./Services" class="text-white hover:text-red-500 text-lg font-medium transition duration-300">Services</a>
          </div>
          <div class="flex items-center space-x-4">
              <div class="relative">
                  <input type="text" placeholder="Search Bikes" class="bg-gray-100 text-black placeholder-gray-500 pl-10 pr-4 py-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 w-40 h-8 lg:w-50 transition duration-300"/>
                  <!-- Search Icon -->
                  <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                  >
                      <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                      />
                  </svg>
              </div>
              
              {#if user}
                  <!-- User Profile Dropdown -->
                  <div class="relative group">
                      <button class="flex items-center space-x-2 focus:outline-none">
                          {#if user.photoURL}
                              <img 
                                  src={user.photoURL} 
                                  alt="User profile" 
                                  class="h-8 w-8 rounded-full object-cover"
                              />
                          {:else}
                              <div class="h-8 w-8 rounded-full bg-red-500 flex items-center justify-center text-white font-medium">
                                  {user.email?.charAt(0).toUpperCase()}
                              </div>
                          {/if}
                          <span class="text-white">{user.displayName || user.email?.split('@')[0]}</span>
                      </button>
                      
                    <div class="absolute right-0 top-9 hidden group-hover:block bg-black/90 backdrop-blur-md shadow-xl rounded-md w-50 py-2 z-50 border border-gray-700/50">
                        <a 
                            href="/profile" 
                            class="flex items-center px-4 py-2 text-white hover:text-red-500 text-lg transition duration-300 group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
                            </svg>
                            Profile Settings
                        </a>
                    
                        <a 
                            href="/profile" 
                            class="flex items-center px-4 py-2 text-white hover:text-red-500 text-lg transition duration-300 group"                        >
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                            </svg>
                            Shortlisted Bikes
                        </a>
                        
                        <a 
                            href="/my-bikes" 
                            class="flex items-center px-4 py-2 text-white hover:text-red-500 text-lg transition duration-300 group"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <!-- Motorcycle Body -->
                            <path d="M5 16l2-4m12 4l-2-4" class="opacity-80"/> <!-- Fork tubes -->
                            <path d="M7 12h10" class="opacity-60"/> <!-- Handlebars -->
                            <path d="M12 12l2-6 4 2-2 6" class="opacity-90"/> <!-- Fuel tank -->
                            
                            <!-- Main Frame -->
                            <path d="M5 16c0-4 2-6 6-6h2c4 0 6 2 6 6" class="group-hover:stroke-[1.7] transition-all"/>
                            
                            <!-- Wheels -->
                            <g class="group-hover:[&>*]:animate-spin-slow">
                              <circle cx="7" cy="16" r="3.5" stroke-dasharray="0.8 1.2"/> <!-- Rear wheel -->
                              <circle cx="17" cy="16" r="3.5" stroke-dasharray="0.8 1.2"/> <!-- Front wheel -->
                              <circle cx="7" cy="16" r="2" stroke-dasharray="0.4 0.6" stroke-width="1"/> <!-- Rear disc -->
                              <circle cx="17" cy="16" r="2" stroke-dasharray="0.4 0.6" stroke-width="1"/> <!-- Front disc -->
                            </g>
                            
                            <!-- Exhaust Pipe -->
                            <path d="M5 14l-2-2v-2l2-2" class="opacity-70"/>
                            
                            <!-- Headlight -->
                            <path d="M19 14l2-2v-4l-2-2" class="opacity-90"/>
                          </svg>     
                            My Bikes
                        </a>
                        
                        <button
                            on:click={handleLogout}
                            class="flex items-center px-4 py-2 text-white hover:text-red-500 text-lg transition duration-300 group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
                            </svg>
                            Logout
                        </button>
                    </div>
                  </div>
              {:else}
                  <a href="/login" class="text-whitetext-lg font-medium hover:text-red-500 transition duration-300">Login</a>
              {/if}
          </div>            
      </div>
      
      <!-- Mobile Toggle Button -->
      <!-- svelte-ignore a11y_consider_explicit_label -->
      <button class="md:hidden" on:click={() => isOpen = !isOpen}>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
      </button>
  </div>
  
  <!-- Mobile Menu -->
  {#if isOpen}
      <div class="md:hidden px-4 py-2 bg-black/80">
          <a href="/" class="block py-2 hover:text-red-400 text-lg">Home</a>
          <a href="./About" class="block py-2 hover:text-red-400 text-lg">About Us</a>
          <details class="group">
              <summary class="block py-2 hover:text-red-400 text-lg cursor-pointer list-none">
                  Used Bikes
                  <svg class="w-4 h-4 ml-1 inline-block transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
              </summary>
              <div class="ml-4">
                  <a href="/" class="block px-4 py-2 hover:text-red-500 text-lg">Modified Bikes</a>
                  <a href="./Old Bikes" class="block px-4 py-2 hover:text-red-500 text-lg">Old bikes</a>
              </div>
          </details>
          <a href="./Services" class="block py-2 hover:text-red-400 text-lg">Services</a>
          
        {#if user}
            <!-- User Profile Dropdown (Mobile) -->
            <details class="group border-t border-gray-700 mt-2 pt-2">
                <summary class="flex items-center py-2 hover:text-red-400 text-lg cursor-pointer list-none">
                      <div class="flex items-center space-x-3">
                          {#if user.photoURL}
                              <img 
                                  src={user.photoURL} 
                                  alt="User profile" 
                                  class="h-8 w-8 rounded-full object-cover"
                              />
                          {:else}
                              <div class="h-8 w-8 rounded-full bg-red-500 flex items-center justify-center text-white font-medium">
                                  {user.email?.charAt(0).toUpperCase()}
                              </div>
                          {/if}
                          <span>{user.displayName || user.email?.split('@')[0]}</span>
                      </div>
                      <svg class="w-4 h-4 ml-1 inline-block transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                </summary>
                  <div>
                    <a 
                    href="/profile" 
                    class="flex items-center px-3 py-2 text-white group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
                    </svg>
                    Profile Settings
                </a>
            
                <a 
                    href="/profile" 
                    class="flex items-center px-3 py-2 text-white group"                        >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                    </svg>
                    Shortlisted Bikes
                </a>
                
                <a 
                    href="/my-bikes" 
                    class="flex items-center px-3 py-2 text-whitegroup"
                >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <!-- Motorcycle Body -->
                    <path d="M5 16l2-4m12 4l-2-4" class="opacity-80"/> <!-- Fork tubes -->
                    <path d="M7 12h10" class="opacity-60"/> <!-- Handlebars -->
                    <path d="M12 12l2-6 4 2-2 6" class="opacity-90"/> <!-- Fuel tank -->
                    
                    <!-- Main Frame -->
                    <path d="M5 16c0-4 2-6 6-6h2c4 0 6 2 6 6" class="group-hover:stroke-[1.7] transition-all"/>
                    
                    <!-- Wheels -->
                    <g class="group-hover:[&>*]:animate-spin-slow">
                      <circle cx="7" cy="16" r="3.5" stroke-dasharray="0.8 1.2"/> <!-- Rear wheel -->
                      <circle cx="17" cy="16" r="3.5" stroke-dasharray="0.8 1.2"/> <!-- Front wheel -->
                      <circle cx="7" cy="16" r="2" stroke-dasharray="0.4 0.6" stroke-width="1"/> <!-- Rear disc -->
                      <circle cx="17" cy="16" r="2" stroke-dasharray="0.4 0.6" stroke-width="1"/> <!-- Front disc -->
                    </g>
                    
                    <!-- Exhaust Pipe -->
                    <path d="M5 14l-2-2v-2l2-2" class="opacity-70"/>
                    
                    <!-- Headlight -->
                    <path d="M19 14l2-2v-4l-2-2" class="opacity-90"/>
                  </svg>     
                    My Bikes
                </a>
                
                <button
                    on:click={handleLogout}
                    class="flex items-center px-3 py-2 text-white group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
                    </svg>
                    Logout
                </button>
                  </div>
            </details>
          {:else}
              <a href="./login" class="block py-2 hover:text-red-400 text-lg">Login</a>
        {/if}
      </div>
  {/if}
</nav>

<!-- Hero Section -->
<div class="relative w-full pt-14">
    {#if mounted}
      <!-- Background Image -->
      <img 
          src="Background.png" 
          alt="Background"
          transition:fly={{ y: 50, duration: 800 }}
          class="absolute inset-0 w-full h-[105vh] object-center -z-10"
        />
    {/if}
  
  <!-- Hero Content -->
  <section class="relative z-10 flex items-center justify-start h-[90vh] text-white px-4 sm:px-8">
      <div class="max-w-2xl">
          {#if mounted}
              <h1 
                  transition:fly={{ y: 50, duration: 800, delay: 400}}
                  class="text-4xl md:text-6xl font-extrabold leading-tight"
              >
                  Fully Modified<br />
                  Old Bikes and<br />
                  Sold Bikes Owner
              </h1>
              
              <p 
                  transition:fly={{ y: 50, duration: 800, delay: 500 }}
                  class="mt-4 text-xl sm:text-2xl font-medium"
              >
                  Discover fully upgraded old bikes expertly modified and ready for the road. Buy directly from owner with confidence.
              </p>
              
              <div
                  transition:fly={{ y: 50, duration: 800, delay: 600 }}
              >
                  <button class="mt-6 bg-[#AE1818] hover:bg-red-600 text-white font-bold py-2 px-6 rounded-2xl transition duration-500">
                      Browse Fully Modified
                  </button>
              </div>
          {/if}
      </div>
  </section>
</div>