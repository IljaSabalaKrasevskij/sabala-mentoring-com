"use client";

type ReelPlayerProps = { id: string; titel: string };

export default function ReelPlayer({ id, titel }: ReelPlayerProps) {
  const pfad = `/weihnachtsvideo/reels/${id}`;
  return (
    <video
      className="wv-reel-video"
      controls
      playsInline
      preload="none"
      poster={`${pfad}.jpg`}
      aria-label={titel}
      onPlay={(event) => {
        const aktuell = event.currentTarget;
        document.querySelectorAll<HTMLVideoElement>("main video").forEach((video) => {
          if (video !== aktuell && !video.paused) video.pause();
        });
      }}
    >
      <source src={`${pfad}.mp4`} type="video/mp4" />
      <track kind="captions" src={`${pfad}.vtt`} srcLang="de" label="Deutsch" />
      Dein Browser kann das Video nicht abspielen. Du kannst es über den Link darunter öffnen.
    </video>
  );
}
