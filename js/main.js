document.addEventListener('DOMContentLoaded', function () {
    async function submitForm(e, formId, url)
    {

        console.log('test')
        e.preventDefault();
        e.stopImmediatePropagation();

        let form = document.getElementById(formId);

        let btn        = document.querySelectorAll('button.btnSubmit');
        btn.forEach(btn => btn.disabled   = true);
        const formData = new FormData(form);

        try {

            const response = await fetch(url, {
                mode: 'no-cors',
                method: 'POST',
                body: formData,
            })


            //const res = await response.json();
            //console.log(res);
            form.reset()

            Swal.fire({
                position: 'center',
                icon: 'success',
                title: 'تم إرسال طلبك بنجاح',
                showConfirmButton: false,
                timer: 1500
            })

            btn.forEach(btn => btn.disabled   = false);

        }catch (e)
        {

            Swal.fire({
                position: 'center',
                icon: 'error',
                title: 'حدث خطأ الرجاء المحاولة مرة أخرى',
                showConfirmButton: false,
                timer: 1500
            })

            btn.forEach(btn => btn.disabled   = false);

        }

        return true;


    }


    let form1 = document.querySelector('#register_appointment');
    if(form1)
    {
        form1.addEventListener('submit', (async function (e) {
            e.preventDefault();
            await submitForm(e, "register_appointment", 'https://docs.google.com/forms/u/1/d/e/1FAIpQLSfov8X6brw7i3kzhfZv14IXJJPv4PB8exm6C80Mcs28ve-TSQ/formResponse')
        }))
    }

    // let form2 = document.querySelector('#register_appointment_2')
    // if(form2)
    // {
    //     console.log('')
    //     form2.addEventListener('submit', (async function (e) {
    //         e.preventDefault();
    //         await submitForm(e, "register_appointment_2", 'https://docs.google.com/forms/u/1/d/e/1FAIpQLScZCtAau2TRbd2khOjglGnloVvlzSBJJrQqLvhxH42lTafDlQ/formResponse')
    //     }))
    // }





});
