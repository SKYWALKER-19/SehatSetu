import React from "react";

const VideoCall = ({ UniqueID}) => {
  return (
    <iframe
      src={`https://meet.jit.si/${UniqueID}`}
      style={{ width: "800px", height: "600px", border: 0 }}
      allow="camera; microphone; fullscreen; display-capture"
      title="Video Call"
    ></iframe>
  );
};

export default VideoCall;
