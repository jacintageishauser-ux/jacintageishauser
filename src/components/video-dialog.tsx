import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import type { PortfolioVideo } from "@/lib/portfolio-data";

type VideoDialogProps = {
  video: PortfolioVideo | null;
  onClose: () => void;
};

export function VideoDialog({ video, onClose }: VideoDialogProps) {
  return (
    <Dialog.Root open={video !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,410px)] -translate-x-1/2 -translate-y-1/2 outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <Dialog.Title className="sr-only">{video?.title ?? "Video del portfolio"}</Dialog.Title>
          <Dialog.Description className="sr-only">
            {video ? `${video.brand}. ${video.description}` : "Reproductor de video"}
          </Dialog.Description>
          {video ? (
            <div className="relative">
              <video
                key={video.id}
                className="max-h-[82vh] w-full rounded-[24px] bg-navy object-contain shadow-2xl"
                src={video.video}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                aria-label={`Video: ${video.title}`}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 rounded-t-[24px] bg-linear-to-b from-navy/75 to-transparent px-5 pb-12 pt-5 text-cream">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">{video.brand}</p>
                <p className="mt-1 font-serif text-2xl leading-tight">{video.title}</p>
              </div>
            </div>
          ) : null}
          <Dialog.Close className="absolute -right-2 -top-3 grid size-11 translate-y-[-100%] place-items-center rounded-full bg-cream text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:-right-14 sm:top-0 sm:translate-y-0" aria-label="Cerrar video">
            <X className="size-5" strokeWidth={1.8} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
