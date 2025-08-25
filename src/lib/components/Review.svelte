<script>
    import {ChevronLeft, ChevronRight} from 'lucide-svelte';
  
    let customerIndex = 0;
    let vendorIndex = 0;
    let customerAnimating = false;
    let vendorAnimating = false;
  
    const customerReviews = [
      {
        image: 'cust1.webp',
        text: `“I bought an old bike through this site, and the experience was fantastic! The process was smooth, and I’m really happy with my purchase.”`,
        user: 'Shalini Singh'
      },
      {
        image: 'cust2.webp',
        text: `“Super smooth experience. Loved the quality of bikes and services.”`,
        user: 'Raj Mehta'
      }
    ];
  
    const vendorReviews = [
      {
        image: 'Vendor.png',
        text: `“This platform has helped me to modify bikes and sell old bikes to enthusiastic buyers.”`,
        user: 'Chetan Jangir'
      },
      {
        image: 'ven2.jpg',
        text: `“ReBike makes the selling process effortless and smooth!”`,
        user: 'Suresh Jain'
      }
    ];
  
    /**
     * @param {string} type
     * @param {number} direction
     */
    function slide(type,direction) {
      if (type === 'customer') {
        if (customerAnimating) return;
        customerAnimating = true;
        customerIndex = (customerIndex + direction + customerReviews.length) % customerReviews.length;
        setTimeout(() => customerAnimating = false, 400);
      } else {
        if (vendorAnimating) return;
        vendorAnimating = true;
        vendorIndex = (vendorIndex + direction + vendorReviews.length) % vendorReviews.length;
        setTimeout(() => vendorAnimating = false, 400);
      }
    }

  </script>
  
  <style>
    .slide-fade {
      transition: transform 0.4s ease-in-out, opacity 0.4s ease-in-out;
    }
  </style>
  
  <section class="bg-[#3A3838] text-white py-12 px-4 sm:px-6">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center items-start gap-10">
      
      <!-- Customer Review -->
      <div class="relative flex flex-col items-center w-full sm:w-1/2">
        <h2 class="text-2xl sm:text-3xl text-[#BEB5B5] font-bold mb-4 text-center">Happy Customers</h2>
        <div class="relative w-80 max-w-md overflow-hidden">
          <div class="bg-[#847C7C] rounded-xl overflow-hidden shadow-md text-center min-h-[400px] flex flex-col justify-between slide-fade"
            style="transform: translateX(0); opacity: 1;">
            <img src={customerReviews[customerIndex].image} alt="customer" class="w-full h-56 object-cover" />
            <div class="p-4 flex flex-col justify-between h-full">
              <p class="mb-3 text-sm sm:text-base">{customerReviews[customerIndex].text}</p>
              <div class="flex justify-center">
                <span class="inline-block px-3 py-1 bg-[#AE1818] rounded-full text-sm text-white text-center w-fit mx-auto">
                  @{customerReviews[customerIndex].user}
                </span>
              </div>
            </div>
          </div>
  
          <!-- Arrows -->
          <button on:click={() => slide('customer', -1)}
            class="absolute left-4 -translate-x-8 top-1/2 transform bg-[#3e3c3c] p-2 rounded-3xl z-10">
            <ChevronLeft class="w-6 h-6" />
          </button>
          <button on:click={() => slide('customer', 1)}
            class="absolute right-4 translate-x-8 top-1/2 transform bg-[#3e3c3c] rounded-3xl p-2 z-10">
            <ChevronRight class="w-6 h-6" />
          </button>
        </div>
      </div>
  
      <!-- Vendor Review -->
      <div class="relative flex flex-col items-center w-full sm:w-1/2">
        <h2 class="text-2xl sm:text-3xl text-[#BEB5B5] font-bold mb-4 text-center">Satisfied Vendors</h2>
        <div class="relative w-80 max-w-md overflow-hidden">
          <div class="bg-[#847C7C] rounded-xl overflow-hidden shadow-md text-center min-h-[400px] flex flex-col justify-between slide-fade"
            style="transform: translateX(0); opacity: 1;">
            <img src={vendorReviews[vendorIndex].image} alt="vendor" class="w-full h-56 object-cover" />
            <div class="p-4 flex flex-col justify-between h-full">
              <p class="mb-3 text-sm sm:text-base">{vendorReviews[vendorIndex].text}</p>
              <div class="flex justify-center">
                <span class="inline-block px-3 py-1 bg-[#AE1818] rounded-full text-sm text-white text-center w-fit mx-auto">
                  @{vendorReviews[vendorIndex].user}
                </span>
              </div>
            </div>
          </div>
  
          <!-- Arrows -->
          <button on:click={() => slide('vendor', -1)}
            class="absolute left-4 -translate-x-8 top-1/2 transform bg-[#3e3c3c] p-2 rounded-3xl text-xl z-10">
            <ChevronLeft class="w-6 h-6" />
          </button>
          <button on:click={() => slide('vendor', 1)}
            class="absolute right-4 translate-x-8 top-1/2 transform bg-[#3e3c3c] p-2 rounded-3xl text-xl z-10">
            <ChevronRight class="w-6 h-6" />
          </button>
        </div>
      </div>
  
    </div>
</section>
