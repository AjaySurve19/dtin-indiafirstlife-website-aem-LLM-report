import { inputfieldInteraction } from '../../../analytics/js/data-layer';
document.addEventListener('DOMContentLoaded', function () {
    var firstExecution = true;
    var currentDate = new Date();
    if (document.querySelector('#dobInput')) {
    var airDatepicker = new AirDatepicker('#dobInput', {
      position({$datepicker, $target, $pointer, done}) { 
        let popper = Popper.createPopper($target, $datepicker, {
            placement: 'bottom',
            modifiers: [
                {
                    name: 'flip',
                    options: {
                      // fallbackPlacements: ['top', 'bottom'],
                        padding: {
                            top:10
                        },
                        'z-index': 200
                    }
                },
                {
                    name: 'offset',
                    options: {
                        offset: [0, 10]
              }
                },
                {
                    name: 'arrow',
                    options: {
                        element: $pointer
                    }
                }
            ]
        })
  
  
        return function completeHide() {
            popper.destroy();
            done();
  }    
  },
    onSelect({date, formattedDate, datepicker}) {
        // datepicker.preventDefault();
        if(datepicker.$el.closest(".input_wrapper") && firstExecution){
            var fieldName = datepicker.$el.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
            var componentName = "claim banner form";
            var productId='';
            inputfieldInteraction(fieldName,componentName,productId);
            firstExecution= false;
        }
        else{
            firstExecution= true;
        }
    },
      autoClose: true,
      // buttons: ['today', 'clear'],
      locale: {
          days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
          months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
          monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          // today: 'Today',
          // clear: 'Clear',
          dateFormat: 'dd/MM/yyyy',
           timeFormat: 'hh:mm aa',
          firstDay: 0
      },
      maxDate: currentDate,
  });
  airDatepicker.init();
    }
  });


$('.disclaimer .discard-img-wrapper .doc-image').click(function(e){
  $(e.currentTarget).parent().parent().css("display","none");
});
