// Device profiles for Jellyfin PlaybackInfo.
// 'webos': webOS hardware decoders (direct play HEVC, H.264, VP9, AV1; AC3, EAC3, AAC, DTS core...).
// 'browser': headless Chromium test runner (direct play only mp4 + h264 + aac).

export function deviceProfile(target = 'browser') {
  const isWebos = target === 'webos'
  return {
    Name: isWebos ? 'LupoFlin LG webOS' : 'LupoFlin Browser',
    MaxStreamingBitrate: 120000000,
    MaxStaticBitrate: 120000000,
    DirectPlayProfiles: [
      {
        Container: isWebos ? 'mp4,m4v,mkv,webm,ts,mov' : 'mp4',
        Type: 'Video',
        VideoCodec: isWebos ? 'h264,hevc,vp9,av1' : 'h264',
        AudioCodec: isWebos ? 'aac,mp3,ac3,eac3,opus,flac,dts' : 'aac',
      },
    ],
    // DTS core only: the TV answers canPlayType "probably" for dtsc but "" for dtsh (DTS-HD), checked 29/11/2026
    // on the 55QNED85T6. Without dts an Italian DTS track forced a full 4K HEVC -> H.264 HLS transcode that froze.
    CodecProfiles: isWebos
      ? [
          {
            Type: 'VideoAudio',
            Codec: 'dts',
            Conditions: [
              { Condition: 'NotEquals', Property: 'AudioProfile', Value: 'DTS-HD MA', IsRequired: false },
              { Condition: 'NotEquals', Property: 'AudioProfile', Value: 'DTS-HD HRA', IsRequired: false },
            ],
          },
        ]
      : [],
    TranscodingProfiles: [
      {
        Container: 'ts',
        Type: 'Video',
        Protocol: 'hls',
        VideoCodec: 'h264',
        AudioCodec: 'aac',
      },
    ],
    SubtitleProfiles: [
      { Format: 'vtt', Method: 'External' },
      { Format: 'srt', Method: 'External' },
      { Format: 'ass', Method: 'External' },
    ],
  }
}
