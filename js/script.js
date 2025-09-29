const noticeEl = document.querySelector('.notice');
const stepperEls = document.querySelectorAll('.stepper');
const burgerEl = document.querySelector('.burger')
const headerlistEl = document.querySelector('.header_list');

if(headerListEl){
  new TransferElements(
  {
    sourceElement: haderListEl,
    breakpoints: {
      767: {
        targetElement: document.querySelector('.header_bottom')
      }
    }
  }
);
}

if (burgerEl){
  const body = document.body;
  const menuEl = document.querySelector('.header_bottom');
  burgerEl.addEventListener('click', () =>{
    burgerEl.classList.toggle('burger--active');
    menuEl.classList.toggle('header_bottom--active');
    body.classList.toggle('stop-scroll') ;
})
}


if (noticeEl){
    const noticeCloseEl = noticeEl.querySelector('.notice_close');
    noticeCloseEl.addEventListener('click', () =>{
      noticeEl.classList.add('notice--hidden')  })
}
if (stepperEls){
  stepperEls.forEach(stepperEl => {
  const stepperInputEl = stepperEl.querySelector('.stepper_input');
  const stepperBtnMinusEl = stepperEl.querySelector('.stepper_btn--minus');
  const stepperBtnPlusEl = stepperEl.querySelector('.stepper_btn--plus');
  const stepperMin = Number(stepperInputEl.getAttribute('min'));
  const stepperMax = Number(stepperInputEl.getAttribute('max'));


  let count = Number(stepperInputEl.value);



  stepperInputEl.addEventListener('change', () => {
      stepperBtnMinusEl.classList.remove('stepper_btn--disabled');
      stepperBtnPlusEl.classList.remove('stepper_btn--disabled');
    if (stepperInputEl.value < stepperMin){
      stepperInputEl.value = stepperMin;
      stepperBtnMinusEl.classList.add('stepper_btn--disabled');

    }

    if (stepperInputEl.value > stepperMin){
      stepperInputEl.value = stepperMax;
      stepperBtnPlusEl.classList.add('stepper_btn--disabled');
    }


  });

  stepperBtnPlusEl.addEventListener('click',() => {
      let count = Number(stepperInputEl.value );
      
    if (count < stepperMax) {
      stepperBtnMinusEl.classList.remove('stepper_btn--disabled');
      stepperBtnPlusEl.classList.remove('stepper_btn--disabled');
      count++
      stepperInputEl.value = count;
    }
    else{
        stepperBtnPlusEl.classList.add('stepper_btn--disabled');
    }
});

  stepperBtnMinusEl.addEventListener('click',() => {
      let count = Number(stepperInputEl.value);
      if (count > stepperMin) {
        stepperBtnPlusEl.classList.remove('stepper_btn--disabled');
        stepperBtnMinusEl.classList.remove('stepper_btn--disabled');
        count--
        stepperInputEl.value = count;
      }
       else{
        stepperBtnMinusEl.classList.add('stepper_btn--disabled');
    }
  });
  });
  

}