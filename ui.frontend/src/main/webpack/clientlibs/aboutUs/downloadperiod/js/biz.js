export function toChangeDateFormate(publishDate) {
    
    /* Create a new Date object with the original date string */
    var date = new Date(publishDate);

    var months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    /* Extract day, month, and year from the date object  */ 
    var day = date.getDate();
    var monthIndex = date.getMonth();
    var year = date.getFullYear();

    var formattedDate = day + ' ' + months[monthIndex] + ' ' + year;

    return formattedDate;
}