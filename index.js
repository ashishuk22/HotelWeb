
document.querySelector('#img1').addEventListener('click',function(){
    document.querySelector('#s1').style.display="block";
    document.querySelector('#s2').style.display="none";
    document.querySelector('#s3').style.display="none";
    document.querySelector('#s4').style.display="none";
   this.style.backgroundColor="rgb(204,165,111)";
   document.querySelector('#img2').style.backgroundColor="black";
   document.querySelector('#img2').style.backgroundColor="black";
   document.querySelector('#img4').style.backgroundColor="black";
});

document.querySelector('#img2').addEventListener('click',function(){
    document.querySelector('#s2').style.display="block";
    document.querySelector('#s3').style.display="none";
    document.querySelector('#s1').style.display="none";
    document.querySelector('#s4').style.display="none";
    this.style.backgroundColor="rgb(204,165,111)";
    document.querySelector('#img4').style.backgroundColor="black";
    document.querySelector('#img3').style.backgroundColor="black";
    document.querySelector('#img1').style.backgroundColor="black";
});

document.querySelector('#img3').addEventListener('click',function(){
    document.querySelector('#s3').style.display="block";
    document.querySelector('#s2').style.display="none";
    document.querySelector('#s1').style.display="none";
    document.querySelector('#s4').style.display="none";
    this.style.backgroundColor="rgb(204,165,111)";
    document.querySelector('#img1').style.backgroundColor="black";
    document.querySelector('#img2').style.backgroundColor="black";
    document.querySelector('#img4').style.backgroundColor="black";
});

document.querySelector('#img4').addEventListener('click',function(){
    document.querySelector('#s4').style.display="block";
    document.querySelector('#s2').style.display="none";
    document.querySelector('#s1').style.display="none";
    document.querySelector('#s3').style.display="none";
    this.style.backgroundColor="rgb(204,165,111)";
    document.querySelector('#img1').style.backgroundColor="black";
    document.querySelector('#img2').style.backgroundColor="black";
    document.querySelector('#img3').style.backgroundColor="black";
});





document.querySelector('.team1').addEventListener('click',function(){
    document.querySelector('.hide1').style.display="block";
    document.querySelector('.team_one_img1').style.height="8.5cm";
})
document.querySelector('.team_one_img1').addEventListener('click',function(){
    document.querySelector('.hide1').style.display="none";
    this.style.height="10.5cm";
})


document.querySelector('.team2').addEventListener('click',function(){
    document.querySelector('.hide2').style.display="block";
    document.querySelector('.team_one_img2').style.height="8.5cm";
})
document.querySelector('.team_one_img2').addEventListener('click',function(){
    document.querySelector('.hide2').style.display="none";
    this.style.height="10.5cm";
})


document.querySelector('.team3').addEventListener('click',function(){
    document.querySelector('.hide3').style.display="block";
    document.querySelector('.team_one_img3').style.height="8.5cm";
})
document.querySelector('.team_one_img3').addEventListener('click',function(){
    document.querySelector('.hide3').style.display="none";
    this.style.height="10.5cm";
})


document.querySelector('.team4').addEventListener('click',function(){
    document.querySelector('.hide4').style.display="block";
    document.querySelector('.team_one_img4').style.height="8.5cm";
})
document.querySelector('.team_one_img4').addEventListener('click',function(){
    document.querySelector('.hide4').style.display="none";
    this.style.height="10.5cm";
})


//preloder

let preloder = document.querySelector('.preloder');

    window.addEventListener('load',function(){
        preloder.style.display='none';
    })

    //menu bar

    document.querySelector('#menu_visible').addEventListener('click',function(){
        document.querySelector('#nav_containt').style.display="block";
        this.style.display="none";
        document.querySelector('#hide_menu').style.display='block';
    })
    document.querySelector('#hide_menu').addEventListener('click',function(){
        document.querySelector('#nav_containt').style.display="none";
        this.style.display="none";
        document.querySelector('#menu_visible').style.display='block';
    })