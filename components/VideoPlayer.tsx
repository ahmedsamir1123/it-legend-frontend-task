'use client'
import React from 'react'
import ReactPlayer from 'react-player'

type Props = {
  url: string;
  playing: boolean;
  onProgressPct: (pct: number) => void;
  onDuration?: (seconds: number) => void;
}

export default function VideoPlayer({ url, playing, onProgressPct, onDuration }: Props) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black aspect-video">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        playing={playing}
        controls
        onDuration={onDuration}
        onProgress={(state) => {
          const { played } = state; // 0..1
          onProgressPct(played);
        }}
      />
    </div>
  )
}
