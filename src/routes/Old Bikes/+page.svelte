<script>
    // Same JavaScript content as before
    let categories = ["All Categories", "Cruiser", "Commuter", "Sports"];
    let selectedCategory = categories[0];
    let priceRanges = ["Price Range", "< ₹50K", "₹50K - ₹1L", "> ₹1L"];
    let selectedPrice = priceRanges[0];
    let searchText = "";
  
    let bikes = [
      {
        title: "2021 Royal Enfield Himalayan Pine Green and Granite Black",
        km: "25,000km",
        fuel: "Petrol",
        price: "₹2.5 Lakh",
        image: "Royal Enfield.webp"
      },
      {
        title: "2024 Hero Xtreme Single Channel ABS",
        km: "2,000km",
        fuel: "Petrol",
        price: "₹1.5 Lakh",
        image: "509217_1736315206073.webp"
      },
      {
        title: "2010 Royal Enfield Thunderbird Disc",
        km: "40,000km",
        fuel: "Petrol",
        price: "₹60000",
        image: "510913_1736532699489.webp"
      },
      {
        title: "2024 Bajaj Pulsar Standard",
        km: "2,500km",
        fuel: "Petrol",
        price: "₹1.8 Lakh",
        image: "521841_1738075668739.webp"
      },
      {
        title: "2020 Bajaj Pulsar Drum",
        km: "7,000km",
        fuel: "Petrol",
        price: "₹75,000",
        image: "545785_1741590409782.webp"
      },
      {
        title: "2018 TVS Star City Plus",
        km: "9,000km",
        fuel: "Petrol",
        price: "₹65,000",
        image: "539625_1740723017627.webp"
      }
    ];
  
    /**
     * @type {string | null}
     */
    let emiResult = null;
    let loanAmount = "";
    let interestRate = "";
    let loanTerm = "";
  
    function calculateEMI() {
      // @ts-ignore
      const principal = parseFloat(loanAmount);
      // @ts-ignore
      const rate = parseFloat(interestRate) / 12 / 100;
      // @ts-ignore
      const time = parseInt(loanTerm);
  
      if (principal > 0 && rate > 0 && time > 0) {
        const emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);
        emiResult = emi.toFixed(2);
      } else {
        emiResult = null;
      }
    }
</script>
  
<div class="min-h-screen bg-[#3A3838] py-8 px-4 sm:px-6 lg:px-8">
    <!-- Header Section -->
    <div class="max-w-7xl mx-auto text-center mb-10">
      <h1 class="text-3xl sm:text-4xl font-bold text-[#BEB5B5] mb-4">
        Premium Pre-Owned Motorcycles
      </h1>
      <p class="text-xl text-white max-w-3xl mx-auto">
        Discover quality used bikes at unbeatable prices with verified condition reports
      </p>
    </div>
  
    <!-- Search and Filters Section -->
    <div class="max-w-7xl mx-auto bg-[#605e5e] rounded-xl shadow-md p-6 mb-10">
      <div class="flex flex-col md:flex-row gap-4 items-center">
        <div class="flex-grow w-full md:w-auto">
          <input
            type="text"
            placeholder="Search by make, model or keyword"
            bind:value={searchText}
            class="w-full px-4 py-3 border text-white border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <select 
            bind:value={selectedCategory}
            class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white"
          >
            {#each categories as category}
              <option class="py-1">{category}</option>
            {/each}
          </select>
          
          <select 
            bind:value={selectedPrice}
            class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white"
          >
            {#each priceRanges as price}
              <option class="py-1">{price}</option>
            {/each}
          </select>
          
          <button 
            class="bg-[#AE1818] text-white hover:bg-red-600 transition duration-500 px-3 py-3 rounded-lg font-medium"
          >
            Find Bikes
          </button>
        </div>
      </div>
    </div>
  
    <!-- Main Content -->
    <div class="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
      <!-- Sidebar - EMI Calculator -->
      <div class="w-full lg:w-80 flex-shrink-0">
        <div class="bg-white rounded-xl shadow-md p-6 sticky top-6">
          <h3 class="text-xl font-bold text-gray-900 mb-4">EMI Calculator</h3>
          
          <div class="space-y-4">
            <div>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="block text-sm font-medium text-gray-700 mb-1">Bike Price (₹)</label>
              <input 
                type="number" 
                bind:value={loanAmount}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                placeholder="e.g. 150000"
              />
            </div>
            
            <div>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
              <input 
                type="number" 
                bind:value={interestRate}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                placeholder="e.g. 8.5"
              />
            </div>
            
            <div>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="block text-sm font-medium text-gray-700 mb-1">Loan Term (months)</label>
              <input 
                type="number" 
                bind:value={loanTerm}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                placeholder="e.g. 36"
              />
            </div>
            
            <button 
              on:click={calculateEMI}
              class="w-full bg-[#AE1818] hover:bg-red-600 transition duration-500 text-white py-2 px-4 rounded-md font-medium"
            >
              Calculate EMI
            </button>
            
            {#if emiResult}
              <div class="mt-4 p-3 bg-green-50 rounded-md border border-green-200">
                <p class="text-sm text-green-800 font-medium">Estimated Monthly Payment</p>
                <p class="text-2xl font-bold text-green-900">₹{emiResult}</p>
                <p class="text-xs text-green-600 mt-1">*For {loanTerm} months at {interestRate}% interest</p>
              </div>
            {/if}
          </div>
        </div>
      </div>
  
      <!-- Bike Listings -->
      <div class="flex-1">
        <div class="mb-6 flex justify-between items-center">
          <h2 class="text-xl font-bold text-white">{bikes.length} Bikes Available</h2>
          <div class="text-sm text-white">Sorted by: <span class="font-medium">Newest First</span></div>
        </div>
  
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {#each bikes as bike}
            <div class="bg-[#847C7C] rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <div class="relative h-48 w-full">
                <img 
                  src={bike.image} 
                  alt={bike.title} 
                  class="w-full h-full object-cover"
                />
                <div class="absolute top-2 right-2 bg-[#AE1818] text-white text-xs font-bold px-2 py-1 rounded">
                  Certified
                </div>
              </div>
              
              <div class="p-5">
                <h3 class="text-lg font-bold text-white mb-1 line-clamp-2">{bike.title}</h3>
                
                <div class="flex items-center text-sm text-white mb-3">
                  <span class="mr-3">{bike.km}</span>
                  <span>{bike.fuel}</span>
                </div>
                
                <div class="flex justify-between items-center">
                  <p class="text-xl font-bold text-white">{bike.price}</p>
                  <button class="rounded-3xl mt-2 bg-[#AE1818] text-white hover:bg-red-600 transition duration-500 w-25 h-8 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          {/each}
        </div>
  
        <!-- Pagination would go here -->
        <div class="mt-10 flex justify-center">
          <nav class="flex items-center gap-1">
            <button class="px-3 py-1 rounded text-white">Previous</button>
            <button class="px-3 py-1 rounded bg-red-600 text-white">1</button>
            <button class="px-3 py-1 rounded text-white">2</button>
            <button class="px-3 py-1 rounded text-white">3</button>
            <button class="px-3 py-1 rounded text-white">Next</button>
          </nav>
        </div>
      </div>
    </div>
</div>