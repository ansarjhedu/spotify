let currentSong=new Audio();
let songs;
let currfolder;
function secondsToMinSec(seconds) {
    if(isNaN(seconds)|| seconds<0){
        return "00:00";
    }
    seconds = Math.floor(seconds);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = remainingSeconds.toString().padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
  }
  
async function getSongs(folder){
        currfolder=folder;
    let songsList=await fetch(`http://127.0.0.1:5500/${currfolder}/`);
    let response=await songsList.text();
    let div=document.createElement("div");
    div.innerHTML=response;
    let aTags=div.getElementsByTagName("a");
        songs=[];
    let songUl=document.querySelector(".listSongs").getElementsByTagName("ul")[0];
        songUl.innerHTML="";
    for(let i=0; i<aTags.length; i++){
        const element=aTags[i];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href.split(`${currfolder}`)[1]);
        }
    }
   
    for (const song of songs) {
        let newName=song.replaceAll("%20"," ");
        songUl.innerHTML+=`<li>
                        <img class="invert img" src="svgs/music.svg" alt="">
                        <div class="info">
                            <h5>${newName}</h5>
                        </div>
                            <img id="play-song" class="img invert" src="svgs/playnow.svg" alt="">
                    </li>`;
        
    }
    Array.from(document.querySelector(".listSongs").getElementsByTagName("li")).forEach(e=>{
        e.addEventListener("click",()=>{
            
            playMusic(e.querySelector(".info").firstElementChild.innerHTML);
        })
    })
    
}
const playMusic=(track,pause=false)=>{
    currentSong.src=`${currfolder}`+ track;
    if(!pause){
        currentSong.play();
        play.src="svgs/pause.svg";
    }
    document.querySelector(".songName").innerHTML=decodeURI(track);
    document.querySelector(".songTime").innerHTML="00/00:00/00";
}
async function main(){
    let play=document.getElementById("play");
        await getSongs("songs/sng/");
    playMusic(songs[0],true)
  
   play.addEventListener("click",()=>{
        if(currentSong.paused){
            currentSong.play();
            play.src="svgs/pause.svg";

        }
        else{
            currentSong.pause();
            play.src="svgs/playnow.svg";
        }
    })
    currentSong.addEventListener("timeupdate",()=>{
        document.querySelector(".songTime").innerHTML=`${secondsToMinSec(currentSong.currentTime)}/
        ${secondsToMinSec(currentSong.duration)}`;
        document.querySelector(".circle").style.left=(currentSong.currentTime/currentSong.duration)*100+"%";
        
    })
    document.querySelector(".playbar").addEventListener("click",e=>{
    let percent=(e.offsetX/e.target.getBoundingClientRect().width)*100
    document.querySelector(".circle").style.left=percent+"%";
    currentSong.currentTime=((currentSong.duration)*percent)/100;
    })
    document.querySelector(".hamburger-container").addEventListener("click",()=>{
        document.querySelector(".left").style.left="0%";
    })
    document.querySelector(".close").addEventListener("click",()=>{
        document.querySelector(".left").style.left="-100%";
    })
    document.getElementById("previous").addEventListener("click",()=>{
        console.log(currentSong.src)
        let index=songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if(index-1>=0){
            playMusic(songs[index-1])
        }
    })
    document.getElementById("next").addEventListener("click",()=>{
        let index=songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if(index+1<songs.length){
            playMusic(songs[index+1])
        }
    })
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
        currentSong.volume=parseInt(e.target.value)/100;
        if(currentSong.volume==0){
            document.getElementById("mute").src="svgs/mute.svg";
        }
        else{
            document.getElementById("mute").src="svgs/volumeup.svg";
        }
    })
    document.getElementById("mute").addEventListener("click",e=>{
      if(e.target.src.endsWith("volumeup.svg")){
           e.target.src= e.target.src.replace("volumeup.svg","mute.svg")
            currentSong.volume=0;
            document.querySelector(".range").getElementsByTagName("input")[0].value=0;
      }
      else{
        e.target.src= e.target.src.replace("mute.svg","volumeup.svg")
        currentSong.volume=.50;
        document.querySelector(".range").getElementsByTagName("input")[0].value=50;
      }
    })
   
    Array.from(document.getElementsByClassName("artist1")).forEach(e=>{
        e.addEventListener("click",async item=>{
            await getSongs(`songs/${item.currentTarget.dataset.folder}/`);
        })
    })
    
} 
main()