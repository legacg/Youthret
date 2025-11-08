/* main.js - handles lightbox, booking form (localStorage), simple interactions */
document.addEventListener('DOMContentLoaded', function(){

  // Lightbox
  const lightbox = document.querySelector('.lightbox');
  const lbImage = document.querySelector('.lightbox img');
  document.querySelectorAll('.gallery-grid img').forEach(img => {
    img.addEventListener('click', ()=>{
      lbImage.src = img.dataset.large || img.src;
      lightbox.style.display = 'flex';
    });
  });
  document.querySelector('.lightbox .close').addEventListener('click', ()=> lightbox.style.display='none');
  lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) lightbox.style.display='none'; });

  // Booking form
  const bookingForm = document.getElementById('booking-form');
  const bookingsList = document.getElementById('bookings-list');

  function loadBookings(){
    const all = JSON.parse(localStorage.getItem('ubuntu_bookings') || '[]');
    bookingsList.innerHTML = '';
    all.slice().reverse().forEach(b => {
      const el = document.createElement('div');
      el.className = 'card';
      el.style.marginBottom = '10px';
      el.innerHTML = '<div class="card-body"><strong>'+b.name+'</strong> — '+b.package+'<div class="small">'+b.email+' • '+b.date+'</div></div>';
      bookingsList.appendChild(el);
    });
  }
  loadBookings();

  bookingForm.addEventListener('submit', function(e){
    e.preventDefault();
    const data = {
      name: bookingForm.name.value,
      email: bookingForm.email.value,
      phone: bookingForm.phone.value,
      package: bookingForm.package.value,
      date: bookingForm.date.value,
      guests: bookingForm.guests.value,
      message: bookingForm.message.value,
      created: new Date().toISOString()
    };
    const arr = JSON.parse(localStorage.getItem('ubuntu_bookings') || '[]');
    arr.push(data);
    localStorage.setItem('ubuntu_bookings', JSON.stringify(arr));
    bookingForm.reset();
    loadBookings();
    alert('Booking received locally. For production, connect form to your backend or a service like Formspree.');
  });

});
