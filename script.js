document.addEventListener('DOMContentLoaded', ()=>{
//değişkenler
    const dateInput = document.querySelector('input[type="date"]');    
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const reservationForm = document.getElementById('reservation-form');
    const successMessage = document.getElementById('success-message');

        //Tarih kısıtlaması
    if(dateInput){
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today); //Geçmiş tarihlerin seçilmesini engeller
    }

        //Mobil menü yönetimi
    if(menuBtn && mobileMenu){
        menuBtn.addEventListener('click', ()=>{

                //Menunun kaydırarak açılılp kapanmasını sağlar
            mobileMenu.classList.toggle('translate-x-full');
            mobileMenu.classList.toggle('translate-x-0');

                //menu açıkken arka planın kaydırılmasını engeller
            document.body.classList.toggle('overflow-hidden');
        });

            //linklerden birine tıklanıldığında menüyü kapatır
        mobileLinks.forEach(link => {
            link.addEventListener('click', ()=>{
                mobileMenu.classList.add('translate-x-full');
                mobileMenu.classList.remove('translate-x-0');
                document.body.classList.remove('overflow-hidden');
            });
        });
    }

            //Rezervasyon formu yönetimi
    if(reservationForm){
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault(); //Sayfanın yenilenmesini engeller

                //Tarih inputunun değerini alır
            const dateValue = dateInput ? dateInput.value : ''; 

            if(!dateValue){
                 //Kullanıcıya geçerli bir tarih seçmesi gerektiğini bildirir
                alert('Lütfen geçerli bir tarih seçin.');
                return; //Formun gönderilmesini engeller
            }

                //Form verilerini kontrol etmek için inputları seçer
            const inputs = reservationForm.querySelectorAll('input');
            let formHatali = false;

            inputs.forEach(input => {
                if(input.value.trim() === ''){ //Boş alan kontrolü
                    formHatali = true;

                    //hatalı alanları amber renginde gösterir
                    input.style.borderColor = '#d97706'; 
               }
               else{
                    //Hata yoksa normal border rengine döner
                input.style.borderColor = '';
               }
            });

            if(formHatali){
                    //Kullanıcıya eksik alan olduğunu bildirir
                alert('Lütfen tüm alanları doldurun.'); 
                return; //Formun gönderilmesini engeller
            }

            if(successMessage){
                    //Formun opaklığını azaltarak gönderildiğini gösterir
                reservationForm.style.opacity = '0.3'; 
                
                    //Formun tekrar gönderilmesini engeller
                reservationForm.style.pointerEvents = 'none';

                    //Başarı mesajını gösterir
                successMessage.classList.remove('hidden'); 
    
                setTimeout(() => {
                        //Başarı mesajını gizler ve formu eski haline getirir
                    successMessage.classList.add('hidden'); 
                    
                        //Formun opaklığını eski haline getirir
                    reservationForm.style.opacity = '1';

                        //Formun tekrar kullanılmasını sağlar
                    reservationForm.style.pointerEvents = 'all'; 

                    reservationForm.reset(); //Formu temizler

                }, 3000); //3 saniye sonra işlemi tamamlar
            }
        });
    }
});