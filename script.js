
let currentSong = new Audio();
let currentIndex = 0;

let currFolder;
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}
async function getSongs(folder) {
    currFolder = folder;
    let songs = []
    let a = await fetch(`http://127.0.0.1:5501/${folder}`)
    let response = await a.text();

    let div = document.createElement('div')
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }

    }
    return songs;


}
const playMusic = (track, pause = false) => {
    currentSong.src = `/${currFolder}/` + track;
    if (!pause) {
        currentSong.play();

    }

    play.src = "img/pause.svg";

    document.querySelector(".songinfo").innerHTML =
        track.replace(".mp3", "").replaceAll("-", " ");
};
//display album
async function displayAlbum() {
    let a = await fetch(`http://127.0.0.1:5501/songs/`)
    let response = await a.text();
    let div = document.createElement('div')
    div.innerHTML = response;
   
    let anchors = div.getElementsByTagName("a");
    let playlis = document.querySelector(".playlis")
    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes("/songs/")) {
            let folder = e.href.split("/songs/").slice(-2)[1]
            let a = await fetch(`http://127.0.0.1:5501/songs/${folder}/info.json`)
            
            let response = await a.json();
            
            playlis.innerHTML = playlis.innerHTML + ` <div  data-folder="${folder}" class="card">
                    <div class="play">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="50" height="50">

                            <circle cx="12" cy="12" r="12" fill="green" />

                            <circle cx="12" cy="12" r="10" fill="none" stroke="black" stroke-width="1.5" />

                            <path
                                d="M15.9453 12.3948C15.7686 13.0215 14.9333 13.4644 13.2629 14.3502C11.648 15.2064 10.8406 15.6346 10.1899 15.4625C9.9209 15.3913 9.6758 15.2562 9.47812 15.0701C9 14.6198 9 13.7465 9 12C9 10.2535 9 9.38018 9.47812 8.92995C9.6758 8.74381 9.9209 8.60868 10.1899 8.53753C10.8406 8.36544 11.648 8.79357 13.2629 9.64983C14.9333 10.5356 15.7686 10.9785 15.9453 11.6052C16.0182 11.8639 16.0182 12.1361 15.9453 12.3948Z"
                                fill="none" stroke="black" stroke-width="1.5" stroke-linejoin="round" />
                        </svg>

                    </div>
                    <img src="/songs/${folder}/cover.jpg"
                        alt="" width="24">

                    <h3>${response.title}</h3>
                    <p>${response.description}</p>
                </div>`

        }
    }
    Array.from(document.getElementsByClassName("card")).forEach(e => {
    e.addEventListener("click", async item => {
        
        songs = await getSongs(`songs/${item.currentTarget.dataset.folder}`);
        currentIndex = 0;
        let songUl = document.querySelector(".songlist ul");
        songUl.innerHTML = "";
        for (const song of songs) {
            songUl.innerHTML += `
                <li>
                    <div class="info">
                        <div>${song}</div>
                    </div>
                    <div class="playnow">
                        <span>Play Now</span>
                    </div>
                </li>
            `;
        }
        if (songs.length > 0) {
            playMusic(songs[currentIndex]);
        }

    })
})
}




//show all the song playlist
async function main() {
    //display albul
    displayAlbum();
    songs = await getSongs("songs/ncs");
    
    playMusic(songs[0], true)
    // var audio = new Audio(songs[0]);
    // audio.play();
    currentSong.addEventListener("loadeddata", () => {

    });
    let songUl = document.querySelector(".songlist").getElementsByTagName("ul")[0];

    for (const song of songs) {
        let songName = song.replaceAll("-", " ").replace(".mp3", "").replace(/\b\w/g, char => char.toUpperCase());
        songUl.innerHTML = songUl.innerHTML + `<li><img src="img/music.svg" class="invert" alt="music">
                            <div class="info">
                                <div>${songName}</div>
                                <div>wick</div>
                            </div>
                            <div class="playnow "> 
                                <span>play Now</span>
                                <img src="img/play.svg"  class="invert" alt="">
                            </div>
                        </li>`;

    }
    // Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
    //     e.addEventListener("click", element => {
    //         console.log(e.querySelector(".info").firstElementChild.innerHTML)
    //         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())

    //     })
    // })
    Array.from(songUl.getElementsByTagName("li")).forEach((e, index) => {
        e.addEventListener("click", () => {
            currentIndex = index;
            
            playMusic(songs[currentIndex]);
        });
    });
    //listen for timeupdate event
    currentSong.addEventListener("timeupdate", () => {

        document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)}/${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%"

    });
}
document.querySelector(".seekbar").addEventListener("click", e => {
    let parcent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = parcent + "%";
    currentSong.currentTime = (currentSong.duration) * parcent / 100


})
//add event listner humburger
document.querySelector(".menu").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
})
//add event listner close menu
document.querySelector(".closebtn").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-100%";
})

//add event listner next previous
previous.addEventListener("click", () => {
    
    if (currentIndex <= 0) {
        return;
    }
    currentIndex--;
    playMusic(songs[currentIndex]);
})
next.addEventListener("click", () => {
    
    if (currentIndex >= songs.length - 1) {
        return;
    }
    currentIndex++;

    playMusic(songs[currentIndex]);


})
///add event to volume
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
    
    currentSong.volume = parseInt(e.target.value) / 100;
})

//load playlist card song

main()


//add event listner play next and previous
play.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play()
        play.src = "img/pause.svg"
    }
    else {
        currentSong.pause()
        play.src = "img/play.svg"
    }
})
//mute volume addeventlistner
document.querySelector(".volume>img").addEventListener("click",e=>{
    let currnetvol=currentSong.volume;
    console.log(currentSong.volume)
    
   
    if(e.target.src.includes("volume.svg")){
        e.target.src="img/mute.svg";
        currentSong.volume=0;
        document.querySelector(".range").getElementsByTagName("input")[0].value=0
    }
    else{

        e.target.src="img/volume.svg";
        currentSong.volume=currnetvol*100;
        document.querySelector(".range").getElementsByTagName("input")[0].value=20;
    }
})