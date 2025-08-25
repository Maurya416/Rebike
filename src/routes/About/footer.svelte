<script>
  import { fly } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
  import { onMount } from 'svelte';

  const links = [
    { name: 'About', href: './About' },
    { name: 'Bikes', href: '#' },
    { name: 'Testimonials', href: '#' },
    { name: 'Contact', href: '#' }
  ];

  let showFooter = false;
  /**
     * @type {Element}
     */
  let footerElement;

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            showFooter = true;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => {
      if (footerElement) {
        observer.unobserve(footerElement);
      }
    };
  });
</script>

<footer 
  bind:this={footerElement}
  class="bg-[#312c2c] text-gray-300 py-10 px-6 md:px-40 overflow-hidden"
>
  {#if showFooter}
    <!-- Main Container -->
    <div 
      transition:fly={{ y: 100, duration: 800, easing: quintOut }}
      class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-10"
    >
      <!-- Left Section - Contact Info -->
      <div transition:fly={{ y: 100, duration: 700, delay: 150, easing: quintOut }}>
        <h1 class="text-4xl font-bold text-[#BEB5B5] hover:text-white transition-all duration-500 transform hover:scale-105">ReBike</h1>
        
        <div class="mt-6 space-y-4 text-sm md:text-base">
          <!-- Email -->
          <div class="flex items-center space-x-3 group" transition:fly={{ y: 50, duration: 600, delay: 300 }}>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href="mailto:impiyush2003@gmail.com" class="group">
              <span class="text-[#989090] text-xl group-hover:text-white transition-all duration-500 group-hover:translate-x-1">impiyush2003@gmail.com</span>
            </a>
          </div>

          <!-- Phone -->
          <div class="flex items-center space-x-3 group" transition:fly={{ y: 50, duration: 600, delay: 450 }}>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h1.28a2 2 0 011.94 1.52l.3 1.2a2 2 0 01-.45 1.9l-1.27 1.27a16.07 16.07 0 006.06 6.06l1.27-1.27a2 2 0 011.9-.45l1.2.3A2 2 0 0121 17.72V19a2 2 0 01-2 2h-.5C9.16 21 3 14.84 3 7.5V7a2 2 0 012-2z" />
            </svg>
            <a href="tel:9653731290" class="group">
              <span class="text-[#989090] text-xl group-hover:text-white transition-all duration-500 group-hover:translate-x-1">+91 9653731290</span>
            </a>
          </div>

          <!-- Address -->
          <div class="flex items-start space-x-3 group" transition:fly={{ y: 50, duration: 600, delay: 600 }}>
            <svg class="w-5 h-5 text-gray-400 mt-1 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21c-4.97-4.72-8-7.99-8-11a8 8 0 1116 0c0 3.01-3.03 6.28-8 11z" />
            </svg>
            <a href="https://www.google.com/maps/search/?api=1&query=302017+Bike+Lane,+Jaipur,+Rajasthan" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="group">
              <span class="text-[#989090] text-xl group-hover:text-white transition-all duration-500 group-hover:translate-x-1">302017 Bike Lane, Jaipur, Rajasthan</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Center Section - Quick Links -->
      <div class="px-20" transition:fly={{ y: 100, duration: 700, delay: 200, easing: quintOut }}>
        <h2 class="text-4xl text-[#BEB5B5] font-semibold mb-4 hover:text-white transition-all duration-500 transform hover:scale-105">Quick Links</h2>
        <ul class="space-y-2 text-sm md:text-base">
          {#each links as link, i}
            <li transition:fly={{ y: 50, duration: 500, delay: 300 + i * 100 }}>
              <a 
                href={link.href} 
                class="relative hover:text-white text-[#989090] text-xl transition-all duration-500
                       before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 
                       before:bg-white before:transition-all before:duration-500 hover:before:w-full
                       hover:translate-x-2"
              >
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Right Section - Social Icons -->
      <div class="flex md:justify-end-safe items-start" transition:fly={{ y: 100, duration: 700, delay: 250, easing: quintOut }}>
        <div class="space-x-2 w-35 text-2xl flex">
          <!-- Twitter -->
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <a 
            href="https://x.com/imPiyush416" 
            class="hover:scale-110 transition-transform duration-500 hover:drop-shadow-[0_0_8px_rgba(29,161,242,0.6)]"
            transition:fly={{ y: 50, duration: 500, delay: 750 }}
          >
            <lord-icon
              src="https://cdn.lordicon.com/jchehboq.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#1da1f2"
              style="width:40px;height:50px"
              class="hover:scale-125 transition-transform duration-300"
            >
            </lord-icon>
          </a>
          
          <!-- Instagram -->
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <a 
            href="https://www.instagram.com/im.__piyush._416/" 
            class="hover:scale-110 transition-transform duration-500 hover:drop-shadow-[0_0_8px_rgba(225,48,108,0.6)]"
            transition:fly={{ y: 50, duration: 500, delay: 850 }}
          >
            <lord-icon
              src="https://cdn.lordicon.com/dbugezxr.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#e1306c"
              style="width:40px;height:50px"
              class="hover:scale-125 transition-transform duration-300"
            >
            </lord-icon>
          </a>
          
          <!-- Facebook -->
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <a 
            href="https://www.facebook.com/Piyushmaurya6196" 
            class="hover:scale-110 transition-transform duration-500 hover:drop-shadow-[0_0_8px_rgba(66,103,178,0.6)]"
            transition:fly={{ y: 50, duration: 500, delay: 950 }}
          >
            <lord-icon
              src="https://cdn.lordicon.com/xowsaqcr.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#4267b2"
              style="width:40px;height:50px"
              class="hover:scale-125 transition-transform duration-300"
            >
            </lord-icon>       
          </a>
        </div>
      </div>
    </div>
    
    <!-- Copyright -->
    <div 
      transition:fly={{ y: 50, duration: 800, delay: 1000, easing: quintOut }}
      class="mt-10 border-t border-gray-700 pt-4 text-center text-xl text-[#989090] hover:text-white transition-colors duration-500"
    >
      &copy; 2025 ReBike. All rights reserved.
    </div>
  {:else}
    <!-- Empty placeholder with same dimensions -->
    <div class="max-w-7xl mx-auto" style="height: 300px; visibility: hidden;"></div>
  {/if}
</footer>