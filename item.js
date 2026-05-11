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