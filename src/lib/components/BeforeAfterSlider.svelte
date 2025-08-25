<!-- src/lib/components/BeforeAfterSlider.svelte -->
<script lang="ts">
    export let beforeImage: string;
    export let afterImage: string;
    export let width: number = 350; // Reduced from 800
    export let height: number = 250; // Reduced from 500
    export let showLabels: boolean = true;
  
    let container: HTMLElement;
    let sliderPosition = 50;
    let isDragging = false;
  
    function startDrag(e: MouseEvent | TouchEvent) {
      isDragging = true;
      e.preventDefault();
      window.addEventListener('mousemove', handleDrag);
      window.addEventListener('touchmove', handleDrag);
      window.addEventListener('mouseup', stopDrag);
      window.addEventListener('touchend', stopDrag);
    }
  
    function handleDrag(e: MouseEvent | TouchEvent) {
      if (!isDragging) return;
      
      const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX;
      const rect = container.getBoundingClientRect();
      let pos = ((clientX - rect.left) / rect.width) * 100;
      
      pos = Math.max(0, Math.min(pos, 100));
      sliderPosition = pos;
    }
  
    function stopDrag() {
      isDragging = false;
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('touchmove', handleDrag);
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchend', stopDrag);
    }
  
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') {
        sliderPosition = Math.max(0, sliderPosition - 1);
      } else if (e.key === 'ArrowRight') {
        sliderPosition = Math.min(100, sliderPosition + 1);
      }
    }
</script>
  
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="relative w-full h-full overflow-hidden rounded-lg select-none mx-auto"
  style="width: {width}px; height: {height}px;"
  bind:this={container}
  on:keydown={handleKeyDown}
  tabindex="0"
>
  <!-- Before Image with object-contain to ensure full visibility -->
  <img
    src={beforeImage}
    alt="Before modification"
    class="absolute inset-0 w-100 h-full object-center bg-gray-100"
  />

  <!-- After Image with object-contain -->
  <div
    class="absolute inset-0 w-full h-full overflow-hidden"
    style={`width: ${sliderPosition}%`}
  >
    <img
      src={afterImage}
      alt="After modification"
      class="absolute inset-0 w-full h-full object-center bg-gray-100"
    />
    </div>
  
    <!-- Slider Handle -->
    <div
      class="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg"
      style={`left: ${sliderPosition}%`}
      on:mousedown={startDrag}
      on:touchstart={startDrag}
    >
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div class="w-4 h-4 rounded-full bg-white border-2 border-gray-800"></div>
      </div>
    </div>
  
    <!-- Labels -->
    {#if showLabels}
      <div class="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-medium">
        BEFORE
      </div>
      <div class="absolute bottom-4 right-4 bg-red-600/70 text-white px-3 py-1 rounded text-sm font-medium">
        AFTER
      </div>
    {/if}
  </div>
  
<style>
    [draggable="true"] {
      user-select: none;
      -webkit-user-drag: none;
    }
</style>