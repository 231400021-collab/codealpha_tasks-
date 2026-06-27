const songs=[

{
title:"Perfect",
artist:"Ed Sheeran",
src:"music/song1.mp3",
cover:"Images/images (2).jpg"
},

{
title:"Believer",
artist:"Imagine Dragons",
src:"music/song2.mp3",
cover:"Images/images (5).jpg"
},

{
title:"Shape of You",
artist:"Ed Sheeran",
src:"music/song3.mp3",
cover:"Images/images (4).jpg"
}

];

let index=0;

const audio=document.getElementById("audio");
const cover=document.getElementById("cover");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const playBtn=document.getElementById("playBtn");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");
const playlist=document.getElementById("playlist");

function loadSong(i){

audio.src=songs[i].src;
cover.src=songs[i].cover;
title.innerHTML=songs[i].title;
artist.innerHTML=songs[i].artist;

}

loadSong(index);

function playPause(){

if(audio.paused){

audio.play();

playBtn.innerHTML='<i class="fas fa-pause"></i>';

}
else{

audio.pause();

playBtn.innerHTML='<i class="fas fa-play"></i>';

}

}

function nextSong(){

index++;

if(index>=songs.length)

index=0;

loadSong(index);

audio.play();

playBtn.innerHTML='<i class="fas fa-pause"></i>';

}

function prevSong(){

index--;

if(index<0)

index=songs.length-1;

loadSong(index);

audio.play();

playBtn.innerHTML='<i class="fas fa-pause"></i>';

}

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

document.getElementById("current").innerHTML=format(audio.currentTime);

document.getElementById("duration").innerHTML=format(audio.duration);

});

progress.oninput=()=>{

audio.currentTime=progress.value;

}

volume.oninput=()=>{

audio.volume=volume.value;

}

audio.onended=()=>{

nextSong();

}

function format(time){

if(isNaN(time))

return "0:00";

let m=Math.floor(time/60);

let s=Math.floor(time%60);

if(s<10) s="0"+s;

return m+":"+s;

}

songs.forEach((song,i)=>{

let li=document.createElement("li");

li.innerHTML="🎵 "+song.title+" - "+song.artist;

li.onclick=()=>{

index=i;

loadSong(index);

audio.play();

playBtn.innerHTML='<i class="fas fa-pause"></i>';

}

playlist.appendChild(li);

});