<template>
  <header>
    <nav>
      <ul class="nav-links">
        <li>
          <router-link to="/" exact-active-class="active">About me</router-link>
        </li>
        <li>
          <router-link to="/mycv" exact-active-class="active">My CV</router-link>
        </li>
        <li>
          <router-link to="/hobbies" exact-active-class="active">My hobbies</router-link>
        </li>
        <li>
          <router-link to="/contactme" exact-active-class="active">Contact me</router-link>
        </li>
      </ul>

      <div class="right-controls">
        <button class="theme-toggle" @click="toggleTheme" :aria-label="'Toggle theme'">
          {{ isDark ? '🌙' : '☀️' }}
        </button>

        <!-- <div class="language-select" @click="toggleDropdown" tabindex="0" @blur="closeDropdown">
          <button class="lang-button" type="button">
            {{ selectedLang.toUpperCase() }}
            <span class="arrow" :class="{ open: dropdownOpen }">▼</span>
          </button> -->

        <!-- <ul v-if="dropdownOpen" class="dropdown">
            <li
              v-for="lang in languages"
              :key="lang"
              :class="{ active: selectedLang === lang }"
              @mousedown.prevent="selectLang(lang)"
            >
              {{ lang.toUpperCase() }}
            </li>
          </ul> -->
        <!-- </div> -->
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header',
  mounted() {
    // Inicjalizacja tematu z localStorage lub systemowego
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      this.isDark = savedTheme === 'dark'
    } else {
      this.isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    this.updateThemeClass()
  },
  methods: {
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
    closeDropdown() {
      setTimeout(() => {
        this.dropdownOpen = false;
      }, 150);
    },
    selectLang(lang) {
      this.selectedLang = lang;
      this.dropdownOpen = false;
    },
    toggleTheme() {
      this.isDark = !this.isDark;
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
      this.updateThemeClass();
    },
    updateThemeClass() {
      if (this.isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
  },
}
</script>

<style scoped>
header {
  background-color: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border);
  padding: 1rem 2rem;
  top: 0;
  z-index: 100;
  backdrop-filter: saturate(180%) blur(10px);
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  width: 100vw;
  box-sizing: border-box;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav a {
  color: var(--color-heading);
  font-weight: 600;
  font-size: 1.1rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  transition: background-color 0.3s, color 0.3s;
  text-decoration: none;
}

nav a:hover {
  background-color: var(--color-border-hover);
  color: var(--color-text);
}

nav a.active {
  color: hsla(160, 100%, 37%, 1);
  border-bottom: 2px solid hsla(160, 100%, 37%, 1);
}

.right-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Theme toggle */

.theme-toggle {
  font-size: 1.3rem;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  color: var(--color-heading);
  transition: background-color 0.3s, color 0.3s;
}

.theme-toggle:hover {
  background-color: var(--color-border-hover);
  color: var(--color-text);
}

/* Language select (bez zmian) */

.language-select {
  position: relative;
  user-select: none;
  cursor: pointer;
  outline: none;
}

.lang-button {
  background: none;
  border: none;
  font-weight: 600;
  font-size: 1rem;
  color: var(--color-heading);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.lang-button:hover,
.language-select:focus .lang-button {
  background-color: var(--color-border-hover);
  color: var(--color-text);
}

.arrow {
  font-size: 0.7rem;
  transition: transform 0.3s ease;
  user-select: none;
}

.arrow.open {
  transform: rotate(180deg);
}

.dropdown {
  position: absolute;
  right: 0;
  top: 110%;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  list-style: none;
  padding: 0.25rem 0;
  margin: 0;
  min-width: 4rem;
  z-index: 200;
}

.dropdown li {
  padding: 0.4rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
  color: var(--color-heading);
  font-weight: 600;
  text-align: center;
  border-radius: 4px;
}

.dropdown li:hover {
  background-color: var(--color-border-hover);
  color: var(--color-text);
}

.dropdown li.active {
  background-color: hsla(160, 100%, 37%, 1);
  color: var(--vt-c-white);
}
</style>