function readJSON(key, defaultValue = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) || defaultValue;
    } catch {
        return defaultValue;
    }
}

function writeJSON(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('clinic:storage'));
}

$(function(){
    $('.time-btn').on('click', function(){
        $('.time-btn').removeClass('active');
        $(this).addClass('active');
    });

    $('#contactForm').on('submit', function(e){
        e.preventDefault();
        const messages = readJSON('messages', []);
        const formData = {
            name: $(this).find('input').eq(0).val(),
            email: $(this).find('input').eq(1).val(),
            phone: $(this).find('input').eq(2).val(),
            message: $(this).find('textarea').val(),
            date: new Date().toLocaleDateString('fa-IR'),
            id: 'm_' + Date.now()
        };
        messages.push(formData);
        writeJSON('messages', messages);
        alert('پیام شما با موفقیت ارسال شد');
        this.reset();
    });

    $('#appointmentForm').on('submit', function(e){
        e.preventDefault();
        

        const selectedTime = $('.time-btn.active').text();
        if (!selectedTime) {
            alert('لطفاً یک زمان را انتخاب کنید');
            return;
        }
        const firstName = $(this).find('input').eq(0).val();
        const lastName = $(this).find('input').eq(1).val();
        const phone = $(this).find('input').eq(2).val();
        const email = $(this).find('input').eq(3).val();
        const subject = $(this).find('input').eq(4).val();
        const description = $(this).find('textarea').val();
        const date = $(this).find('input').eq(5).val();
        const appointments = readJSON('appointments', []);
        const appointmentData = {
            id: 'a_' + Date.now(),
            name: firstName + ' ' + lastName,
            phone: phone,
            email: email,
            subject: subject,
            description: description,
            date: date,
            time: selectedTime,
            status: 'pending',
            createdAt: new Date().toLocaleDateString('fa-IR')
        };

        appointments.push(appointmentData);
        writeJSON('appointments', appointments);
        
        alert('نوبت شما با موفقیت ثبت شد!');
        this.reset();
        $('.time-btn').removeClass('active');
    });


    $('#loginBtn').on('click', function(){
        const username = $('#username').val();
        const password = $('#password').val();
        
        if(username === 'admin' && password === 'admin'){
            localStorage.setItem('auth', 'true');
            window.open('admin.html', '_blank');
            $('#loginModal').modal('hide');
        } else {
            alert('نام کاربری یا رمز عبور اشتباه است');
        }
    });

    $(document).on('keypress', function(e) {
        if (e.ctrlKey && e.key === 'd') {
            const debugBox = $('#debugBox');
            if (debugBox.is(':visible')) {
                debugBox.hide();
            } else {
                const data = {
                    appointments: readJSON('appointments', []),
                    messages: readJSON('messages', []),
                    auth: localStorage.getItem('auth')
                };
                debugBox.text(JSON.stringify(data, null, 2)).show();
            }
        }
    });
});