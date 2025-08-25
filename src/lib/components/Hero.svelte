<script>
  import { onMount } from 'svelte';
  import { fly } from 'svelte/transition';
  
  let mounted = false;
  
  const bikes = [
    {
      name: 'Sinnis Hoodlum 125cc',
      year: 2022,
      description: 'Custom cafe racer style by custom',
      image: 'Sinnis Hoodlum Trick Silver.jpeg',
    },
    {
      name: 'Royal Enfield Classic 350',
      year: 2021,
      description: 'Vintage scrambler design',
      image: 'Royal Enfield classic 350 metallo silver.jpeg',
    },
    {
      name: 'Bajaj Pulsar N250',
      year: 2024,
      description: 'Black and Red bobber build',
      image: 'Bajaj Auto launches two all-new Pulsar 250s - N250 & F250 in India.jpeg',
    },
    {
      name: 'KTM RS125',
      year: 2025,
      description: 'Jaipur Modified Center',
      image: 'KTM set to launch RC125, 200 and 390.jpeg',
    },
    {
      name: 'Yamaha XSR500',
      year: 2020,
      description: 'Jagatpura Bikes Hub',
      image: 'Yamaha XSR900.jpeg',
    },
    {
      name: 'Atacama 700',
      year: 2023,
      description: 'Gopalpura Rebike Hub',
      image: 'Atacama 700.jpeg',
    },
    {
      name:"TVS Ronin 225cc",
      year:2020,
      description: "jaipur bike",
      image: 'tvs ronin 225cc modified.jpeg',
    },
    {
      name:"Ducati Monstar ",
      year:2021,
      description: "jaipur bike",
      image: 'Ducati Monster.jpeg',
    }
  ];

  onMount(() => {
    mounted = true;
  });
</script>

<section class="px-4 py-10 bg-[#3A3838] text-white">
  <h2 
    transition:fly={{ y: 30, duration: 600 }}
    class="text-3xl font-bold mb-8"
  >
    Upgraded Bikes For Sale
  </h2>
  
  <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
    {#each bikes as bike, index (bike.name)}
      <div
        transition:fly={{ 
          y: 50, 
          duration: 600, 
          delay: 100 + (index * 100) 
        }}
        class="bg-[#847C7C] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <img 
          src={bike.image} 
          alt={bike.name} 
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h3 class="text-xl font-semibold">{bike.name}</h3>
          <p class="text-sm text-gray-300">Modified {bike.year}</p>
          <p class="mt-1 text-gray-200">{bike.description}</p>
          <button 
            class="mt-3 px-4 py-2 rounded-3xl bg-[#AE1818] text-white hover:bg-red-600 transition duration-300"
          >
            View Details
          </button>
        </div>
      </div>
    {/each}
  </div>
</section>