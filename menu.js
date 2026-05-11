window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  
  if (window.scrollY > 50) {
    // Saat scroll turun, tambahkan class nav-full
    navbar.classList.add('nav-full');
  } else {
    // Saat kembali ke atas, hapus class nav-full
    navbar.classList.remove('nav-full');
  }
});

function switchMenu(type) {
      const foodMenu = document.getElementById('menu-food');
      const drinkMenu = document.getElementById('menu-drink');
      const btnFood = document.getElementById('btn-food');
      const btnDrink = document.getElementById('btn-drink');

      if (type === 'food') {
        // Show Food
        foodMenu.classList.remove('hidden');
        drinkMenu.classList.add('hidden');
        // Toggle Button Style
        btnFood.classList.add('bg-[#8b3d30]', 'text-white');
        btnDrink.classList.remove('bg-[#8b3d30]', 'text-white');
      } else {
        // Show Drink
        foodMenu.classList.add('hidden');
        drinkMenu.classList.remove('hidden');
        // Toggle Button Style
        btnDrink.classList.add('bg-[#8b3d30]', 'text-white');
        btnFood.classList.remove('bg-[#8b3d30]', 'text-white');
      }
    }