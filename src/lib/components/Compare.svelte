<!-- src/routes/bikes/+page.svelte -->
<script lang="ts">
  import BeforeAfterSlider from './BeforeAfterSlider.svelte';
  import { fade, fly } from 'svelte/transition';
  import { ChevronLeft, ChevronRight } from 'lucide-svelte';
    import Dice_3 from 'lucide-svelte/icons/dice-3';
    import Rotate_3d from 'lucide-svelte/icons/rotate-3d';
  
  interface Bike {
    name: string;
    before: string;
    after: string;
    modTime: string;
    cost: string;
    parts: string[];
    modifier: string;
  }

  const bikes: Bike[] = [
    {
      name: "Bajaj Pulsar 125 Modified",
      before: "before & after/Bajaj Pulsar Into CafeRacer.jpeg",
      after: "before & after/Modified Bajaj Pulsar Into CafeRacer By Nitro Street.jpeg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },
    {
      name: "Hero Spelender Plus Modified",
      before: "before & after/Hero Splendor Plus Modified Bike.jpeg",
      after: "before & after/Hero Splendor Plus.jpeg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },
    {
      name: "BMW R80 Monolever Custom",
      before: "before & after/BMW R80 Monolever Custom .jpeg",
      after: "before & after/BMW R80 Monolever Custom Before and After.jpeg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },
    {
      name: "Yamaha fz16 Modified",
      before: "before & after/Yamaha fz16 by @bromotorcompany.jpeg",
      after: "before & after/Yamaha fz16.jpeg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },

    {
      name: "Honda Shine Modified",
      before: "before & after/honda modified.jpg",
      after: "before & after/download (1).jpg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },

    {
      name: "Suzuki GSR 600",
      before: "before & after/download.jpg",
      after: "before & after/gsr 600.jpg",
      modTime: "6 Weeks",
      cost: "₹85,000",
      parts: ["Cafe Racer Seat", "Clip-on Handlebars", "Custom Exhaust"],
      modifier: "Jaipur Customs"
    },
    // Add more bikes if needed
  ];

  let sliderContainer: HTMLElement;

  const scrollLeft = () => {
    if (sliderContainer) {
      sliderContainer.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderContainer) {
      sliderContainer.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };
</script>

<section class="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <div class="text-center mb-16" transition:fly={{ y: 50, duration: 500 }}>
      <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        POPULAR <span class="text-red-600">BIKES</span> BEFORE & AFTER
      </h1>
      <p class="text-lg text-gray-600 max-w-3xl mx-auto">
        Professional transformations by India's top bike Vendors
      </p>
    </div>

    <!-- Navigation buttons -->
    <div class="relative">
      <button
        on:click={scrollLeft}
        class="absolute left-0 top-55 -translate-y-1/2 -ml-4 z-10 bg-[#3e3c3c] rounded-full p-2 shadow-md transition-colors"
        aria-label="Scroll left"
      >
        <ChevronLeft size={24} class="text-white" />
      </button>
      
      <button
        on:click={scrollRight}
        class="absolute right-0 top-55 -translate-y-1/2 -mr-4 z-10 bg-[#3e3c3c] rounded-full p-2 shadow-md transition-colors"
        aria-label="Scroll right"
      >
        <ChevronRight size={24} class="text-white" />
      </button>

      <!-- Bike Comparisons - Now scrollable horizontally -->
      <div
        bind:this={sliderContainer}
        class="grid grid-flow-col auto-cols-[minmax(300px,1fr)] gap-6 overflow-x-auto pb-6 scrollbar-hide"
        style="scroll-snap-type: x mandatory;"
      >
        {#each bikes as bike, i (bike.name)}
          <div 
            transition:fly={{ y: 50, duration: 600, delay: i * 100 }}
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 w-full"
            style="scroll-snap-align: start;"
          >
            <!-- Slider Container -->
            <div class="relative h-56 w-full flex items-center justify-center bg-gray-100">
              <BeforeAfterSlider
                beforeImage={bike.before}
                afterImage={bike.after}
                width={350}  
                height={200}
              />
            </div>

            <!-- Bike Details -->
            <div class="p-4">
              <div class="flex justify-between items-start mb-2">
                <h2 class="text-xl font-bold text-gray-900">{bike.name}</h2>
                <span class="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                  {bike.modifier}
                </span>
              </div>

              <div class="flex justify-between text-sm text-gray-500 mb-4">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {bike.modTime}
                </span>
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {bike.cost}
                </span>
              </div>

              <div class="mb-4">
                <h3 class="text-sm font-semibold text-gray-700 mb-2">MODIFICATIONS:</h3>
                <ul class="text-xs text-gray-600 space-y-1.5">
                  {#each bike.parts as part}
                    <li class="flex items-start">
                      <svg class="w-3 h-3 mt-0.5 mr-2 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      {part}
                    </li>
                  {/each}
                </ul>
              </div>

              <button class="w-full bg-[#AE1818] hover:bg-red-600 text-white py-2.5 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center">
                View Full Build
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </button>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
</style>