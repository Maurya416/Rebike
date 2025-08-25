<script>
  import { fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  let show = false;

  onMount(() => {
    show = true;
  });
</script>

<section class="bg-[#d3caca] py-16 px-6 sm:px-10 lg:px-24 text-gray-800 relative">
  {#if show}
  <div in:fly={{ y: 100, duration: 700, delay: 400 }} class="max-w-7xl mx-auto text-center mb-12">
    <h2 class="text-3xl sm:text-4xl font-extrabold mb-4 text-[#AE1818]">Why Choose ReBike?</h2>
    <p class="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
      ReBike is revolutionizing the way pre-owned and modified bikes are bought and sold. We empower bike lovers, sellers, and modifiers with a platform that guarantees trust, value, and ease.
    </p>
  </div>
  {/if}

  {#if show}
    <div class="grid md:grid-cols-2 sm:grid-cols-2 gap-18 items-center mb-12">
      
      <!-- Feature 1 -->
      <div in:fly={{ y: 100, duration: 700, delay: 500 }} class="flex items-start gap-6">
        <div class="bg-[#AE1818] text-white p-4 rounded-full">
          <img src="https://img.icons8.com/ios-filled/100/FFFFFF/checkmark.png" alt="tick mark" class="h-6 w-12" />
        </div>
        <div>
          <h3 class="text-2xl font-semibold mb-1">Verified Bike Listings</h3>
          <p class="text-gray-600">Every bike listed on ReBike goes through a quality check, ensuring only the best pre-owned and modified bikes reach you.</p>
        </div>
      </div>

      <!-- Feature 2 -->
      <div in:fly={{ y: 100, duration: 700, delay: 400 }} class="flex items-start gap-6">
        <div class="bg-[#AE1818] text-white p-4 rounded-full">
          <img src="https://img.icons8.com/ios-filled/100/FFFFFF/conference-call.png" alt="two users" class="h-7 w-13"/>
        </div>
        <div>
          <h3 class="text-2xl font-semibold mb-1">Direct Owner Contact</h3>
          <p class="text-gray-600">No middlemen. Chat or call the owners or vendors directly to make your deal smoother and more personal.</p>
        </div>
      </div>

      <!-- Feature 3 -->
      <div in:fly={{ y: 100, duration: 700, delay: 800 }} class="flex items-start gap-6">
        <div class="bg-[#AE1818] text-white p-4 rounded-full">
          <img src="https://img.icons8.com/ios-filled/100/FFFFFF/maintenance.png" alt="tools" class="h-7 w-11"/>
        </div>
        <div>
          <h3 class="text-2xl font-semibold mb-1">Customized Bike Marketplace</h3>
          <p class="text-gray-600">Looking for something unique? Discover stunning modified bikes with detailed upgrade reports.</p>
        </div>
      </div>

      <!-- Feature 4 -->
      <div in:fly={{ y: 100, duration: 700, delay: 800 }} class="flex items-start gap-6">
        <div class="bg-[#AE1818] text-white p-4 rounded-full">
          <img src="https://img.icons8.com/ios-filled/100/FFFFFF/lock.png" alt="security lock" class="h-7 w-12"/>
        </div>
        <div>
          <h3 class="text-2xl font-semibold mb-1">Secure & Transparent</h3>
          <p class="text-gray-600">Your data and transactions are safe. We value trust above all and ensure full transparency in listings.</p>
        </div>
      </div>

      <!-- Feature 5 -->
      <div in:fly={{ y: 100, duration: 700, delay: 800 }} class="flex items-start gap-6">
        <div class="bg-[#AE1818] text-white p-4 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="6" width="18" height="10" rx="1" />
            <path d="M19 6h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1" />
            <circle cx="6" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
            <path d="M12 6V2M9 5l3-3 3 3" />
          </svg>
        </div>
        <div>
          <h3 class="text-2xl font-semibold mb-1">Pickup & Drop</h3>
          <p class="text-gray-600">Enjoy hassle-free transportation of your bike with our pickup and drop.</p>
        </div>
      </div>

      <!-- CTA Button -->
      <div in:fly={{ y: 100, duration: 700, delay: 800 }} class="text-right mt-8">
        <a href="#/" class="inline-flex items-center justify-center rounded-4xl bg-[#AE1818] hover:bg-[#8a1212] text-white font-bold py-2 px-2 transition duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
          <span>Chat with Vendor</span>
        </a>
      </div>
      
    </div>
  {/if}
</section>