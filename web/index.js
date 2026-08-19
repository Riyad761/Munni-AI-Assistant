// DOM elements
const talkBtn = document.getElementById("talkBtn");
const micBtn = document.getElementById("micBtn");
const leaveBtn = document.getElementById("leaveBtn");
const statusDiv = document.getElementById("status");
const audioContainer = document.getElementById("audioContainer");

let meeting = null;
let isMicOn = true;

// "Talk to Support" বাটনে চাপ দিলে
talkBtn.addEventListener("click", async () => {
  talkBtn.style.display = "none";
  statusDiv.textContent = "সংযোগ হচ্ছে... একটু অপেক্ষা করুন";
  initializeMeeting();
});

function initializeMeeting() {
  window.VideoSDK.config(TOKEN);

  meeting = window.VideoSDK.initMeeting({
    meetingId: ROOM_ID,
    name: "Website Visitor",
    micEnabled: true,
    webcamEnabled: false,
  });

  meeting.join();

  meeting.localParticipant.on("stream-enabled", (stream) => {
    if (stream.kind === "audio") {
      isMicOn = true;
    }
  });

  meeting.on("meeting-joined", () => {
    statusDiv.textContent = "✅ সংযুক্ত — কথা বলুন";
    micBtn.style.display = "inline-block";
    leaveBtn.style.display = "inline-block";
  });

  meeting.on("meeting-left", () => {
    audioContainer.innerHTML = "";
    statusDiv.textContent = "কল শেষ হয়েছে";
    talkBtn.style.display = "inline-block";
    micBtn.style.display = "none";
    leaveBtn.style.display = "none";
  });

  // যখন AI এজেন্ট (participant) মিটিং-এ জয়েন করে
  meeting.on("participant-joined", (participant) => {
    let audioElement = createAudioElement(participant.id);
    participant.on("stream-enabled", (stream) => {
      if (stream.kind === "audio") {
        setRemoteAudioTrack(stream, participant);
        audioContainer.appendChild(audioElement);
      }
    });
  });

  meeting.on("participant-left", (participant) => {
    let el = document.getElementById(`a-${participant.id}`);
    if (el) el.remove();
  });
}

function createAudioElement(pId) {
  let audioElement = document.createElement("audio");
  audioElement.setAttribute("autoPlay", "true");
  audioElement.setAttribute("playsInline", "true");
  audioElement.setAttribute("id", `a-${pId}`);
  audioElement.style.display = "none";
  return audioElement;
}

function setRemoteAudioTrack(stream, participant) {
  const audioElement = document.getElementById(`a-${participant.id}`);
  if (audioElement) {
    const mediaStream = new MediaStream();
    mediaStream.addTrack(stream.track);
    audioElement.srcObject = mediaStream;
    audioElement.play().catch((err) => console.error("audio play failed", err));
  }
}

// Mute/Unmute
micBtn.addEventListener("click", () => {
  if (isMicOn) {
    meeting?.muteMic();
    micBtn.textContent = "Unmute";
  } else {
    meeting?.unmuteMic();
    micBtn.textContent = "Mute / Unmute";
  }
  isMicOn = !isMicOn;
});

// Leave call
leaveBtn.addEventListener("click", () => {
  meeting?.leave();
});
