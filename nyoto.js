const bookBtn = document.getElementById("bookBtn");
const bookingModal = document.getElementById("bookingModal");
const closeBooking = document.getElementById("closeBooking");
const bookingForm = document.getElementById("bookingForm");
const successMsg = document.getElementById("successMsg");

bookBtn.addEventListener("click", () => {
    bookingModal.style.display = "flex";
});

closeBooking.addEventListener("click", () => {
    bookingModal.style.display = "none";
});

bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    bookingForm.style.display = "none";
    successMsg.style.display = "block";

    setTimeout(() => {

        bookingModal.style.display = "none";

        bookingForm.style.display = "flex";
        successMsg.style.display = "none";

        bookingForm.reset();

    }, 3000);
});
// Image Modal
function openImage(imageSrc){

    document.getElementById("imageModal").style.display = "flex";

    document.getElementById("popupImage").src = imageSrc;
}

function closeImage(){

    document.getElementById("imageModal").style.display = "none";
}
const imageModal = document.getElementById("imageModal");

imageModal.addEventListener("click", (e) => {

    if(e.target === imageModal){

        imageModal.style.display = "none";
    }

});

// reviews
const reviews = [

{
name:"Priya Sharma",
text:"Amazing food and beautiful ambience."
},

{
name:"Rahul Verma",
text:"One of the best dining experiences."
},

{
name:"Anjali Mehta",
text:"Excellent service and rooftop view."
},

{
name:"Aman Singh",
text:"Exceptional interpretation of Indian cuisine."
},

{
name:"Neha Gupta",
text:"Every dish was beautifully presented."
},

{
name:"Karan Patel",
text:"Perfect place for family dinners."
},

{
name:"Simran Kaur",
text:"The atmosphere was unforgettable."
},

{
name:"Arjun Mehta",
text:"Creative menu and wonderful ambiance."
},

{
name:"Riya Shah",
text:"One of the finest dining experiences."
}

];

let start = 0;

function showReviews(){

const container =
document.getElementById("reviewsContainer");

container.innerHTML = "";

for(let i=0;i<3;i++){

const review =
reviews[(start+i)%reviews.length];

container.innerHTML += `
<div class="review-card">
<h3>⭐⭐⭐⭐⭐</h3>
<p>${review.text}</p>
<h4>${review.name}</h4>
</div>
`;

}

start = (start + 3) % reviews.length;
}

showReviews();

setInterval(showReviews,4000);