<template>
  <div>
    <main-header class="sticky top-0" />

    <main class="flex flex-col grow pt-6 px-10">
      <div class="w-full max-w-140 mx-auto">
        <slot></slot>
      </div>
    </main>
  </div>
</template>
